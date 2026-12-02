import { Knex } from 'knex';
import { HttpStatus, Inject, Injectable } from '@nestjs/common';
import { ClsService } from 'nestjs-cls';
import { ServiceError } from '@/modules/Items/ServiceError';
import { TENANCY_DB_CONNECTION } from '@/modules/Tenancy/TenancyDB/TenancyDB.constants';
import { ExtUnitOfWork } from '../common/ExtUnitOfWork.service';
import { ExtMetadataService } from '../common/ExtMetadata.service';
import {
  LedgerPostingsService,
  Posting,
} from '../common/LedgerPostings.service';
import { fromCents, toCents } from '../common/money';
import { toPlainDate } from '../common/timestamps';
import { ExtRecordKind } from '../LedgerExt.constants';
import { ExtAccountTreeService } from '../Accounts/ExtAccountTree.service';
import {
  LedgerAccountBrief,
  LedgerAccountsService,
} from '../Accounts/LedgerAccounts.service';
import { ExtLockService } from '../Lock/ExtLock.service';
import { LedgerWorkspacesService } from '../Workspaces/LedgerWorkspaces.service';
import { toIso } from '../Trade/TradePaymentViews.service';
import {
  BANK_ERRORS,
  BANK_LINE_REFERENCE,
  BankLineStatus,
  bankPaging,
} from './bank.constants';
import { CategorizeBankLineDto } from './LedgerBank.dto';
import { LedgerBankAccountsService } from './LedgerBankAccounts.service';

const ACCOUNTS = 'ext_bank_accounts';
const LINES = 'ext_bank_lines';
const PARTS = 'ext_bank_line_parts';

export interface BankLineView {
  id: number;
  bankAccountId: number;
  bankAccountName: string;
  bankAccountMask: string | null;
  postedOn: string;
  /** Above zero; `direction` says which way the money went. */
  amount: string;
  direction: 'inflow' | 'outflow';
  description: string | null;
  counterparty: string | null;
  memo: string | null;
  status: BankLineStatus;
  exclusionType: string | null;
  /** The accounts the line was categorized to; empty until it is. */
  parts: Array<{ account: LedgerAccountBrief | null; amount: string }>;
  categorizedAt: string | null;
  createdAt: string | null;
}

export interface BankLinesQuery {
  page?: string | number;
  pageSize?: string | number;
  /** `true` for lines dealt with, `false` for lines still to deal with. */
  categorized?: string;
  direction?: string;
  q?: string;
  from?: string;
  to?: string;
  amountMin?: string;
  amountMax?: string;
  /** Bank account ids, separated by commas. */
  bankAccountIds?: string;
  sortBy?: string;
  order?: string;
  /** `false` reads what is held, without asking the bank first. */
  sync?: string;
}

const abs = (value: bigint): bigint => (value < 0n ? -value : value);

/**
 * Bank lines: what a bank reports on an account, one line per movement of
 * money.
 *
 * A line posts nothing until it is categorized. Categorizing it posts one
 * entry on the line's day, between the bank account's ledger account and the
 * account or accounts named, counted on both bases. A line excluded posts
 * nothing and counts as dealt with. Either can be undone, which takes the
 * entry out again.
 */
@Injectable()
export class LedgerBankLinesService {
  constructor(
    @Inject(TENANCY_DB_CONNECTION)
    private readonly tenantKnex: () => Knex,
    private readonly cls: ClsService,
    private readonly uow: ExtUnitOfWork,
    private readonly postings: LedgerPostingsService,
    private readonly metadata: ExtMetadataService,
    private readonly tree: ExtAccountTreeService,
    private readonly accounts: LedgerAccountsService,
    private readonly lock: ExtLockService,
    private readonly workspaces: LedgerWorkspacesService,
    private readonly bankAccounts: LedgerBankAccountsService,
  ) {}

  /** Lines of accounts that are confirmed and not archived. */
  private scope(db: Knex | Knex.Transaction): Knex.QueryBuilder {
    return db(`${LINES} as l`)
      .join(`${ACCOUNTS} as b`, 'b.id', 'l.bank_account_id')
      .whereNull('l.removed_at')
      .whereNotNull('b.confirmed_at')
      .whereNull('b.archived_at');
  }

  /**
   * Bank lines, paged. Before reading, connections whose last read of the
   * bank is old are brought up to date.
   */
  public async list(query: BankLinesQuery): Promise<{
    data: BankLineView[];
    pagination: { total: number; page: number; pageSize: number };
  }> {
    if (query.sync !== 'false') {
      await this.bankAccounts.syncAll({ staleOnly: true });
    }
    const { page, pageSize } = bankPaging(query);
    const knex = this.tenantKnex();
    const filtered = () => {
      const q = this.scope(knex);

      if (query.categorized === 'true') {
        q.whereNot('l.status', 'uncategorized');
      } else if (query.categorized === 'false') {
        q.where('l.status', 'uncategorized');
      }
      if (query.direction === 'inflow') q.where('l.amount', '>', 0);
      if (query.direction === 'outflow') q.where('l.amount', '<', 0);
      if (query.from) q.where('l.posted_on', '>=', toPlainDate(query.from));
      if (query.to) q.where('l.posted_on', '<=', toPlainDate(query.to));
      if (query.amountMin) {
        q.whereRaw('ABS(??) >= ?', [
          'l.amount',
          fromCents(toCents(query.amountMin)),
        ]);
      }
      if (query.amountMax) {
        q.whereRaw('ABS(??) <= ?', [
          'l.amount',
          fromCents(toCents(query.amountMax)),
        ]);
      }
      const ids = String(query.bankAccountIds ?? '')
        .split(',')
        .map((id) => Number(id))
        .filter((id) => Number.isInteger(id) && id > 0);
      if (ids.length > 0) q.whereIn('l.bank_account_id', ids);

      const text = String(query.q ?? '').trim();
      if (text) {
        const like = `%${text.replace(/[\\%_]/g, (c) => `\\${c}`)}%`;
        q.where((w) =>
          w
            .where('l.description', 'like', like)
            .orWhere('l.counterparty', 'like', like)
            .orWhere('l.memo', 'like', like),
        );
      }
      return q;
    };
    const direction =
      String(query.order).toLowerCase() === 'asc' ? 'asc' : 'desc';
    const [{ total }] = await filtered().count({ total: '*' });
    const sorted = filtered();

    if (query.sortBy === 'amount') {
      sorted.orderByRaw(`ABS(??) ${direction}`, ['l.amount']);
    } else {
      sorted.orderBy('l.posted_on', direction);
    }
    const rows = await sorted
      .orderBy('l.id', direction)
      .limit(pageSize)
      .offset((page - 1) * pageSize)
      .select('l.id as id');

    return {
      data: await this.views(rows.map((row: any) => Number(row.id))),
      pagination: { total: Number(total), page, pageSize },
    };
  }

  public async get(lineId: number): Promise<BankLineView> {
    const [view] = Number.isInteger(lineId) ? await this.views([lineId]) : [];
    if (!view) throw this.notFound(lineId);
    return view;
  }

  private notFound(lineId: number): ServiceError {
    return new ServiceError(
      BANK_ERRORS.BANK_LINE_NOT_FOUND,
      'The bank line was not found.',
      { lineId },
      HttpStatus.NOT_FOUND,
    );
  }

  // --------------------------------------------------------- changes --

  /**
   * Says what a line is. A line already categorized is categorized afresh:
   * its earlier entry is replaced.
   */
  public async categorize(
    lineId: number,
    dto: CategorizeBankLineDto,
  ): Promise<BankLineView> {
    const resolve = await this.accountResolver([dto]);
    await this.uow.withTransaction((trx) =>
      this.categorizeWithin(lineId, dto, resolve, trx),
    );
    return this.get(lineId);
  }

  /** Categorizes several lines, all of them or none. */
  public async categorizeMany(
    items: Array<CategorizeBankLineDto & { lineId: number }>,
  ): Promise<BankLineView[]> {
    const resolve = await this.accountResolver(items);
    await this.uow.withTransaction(async (trx) => {
      for (const item of items) {
        await this.categorizeWithin(item.lineId, item, resolve, trx);
      }
    });
    return this.views(items.map((item) => item.lineId));
  }

  /** Puts a line back to be dealt with, taking its entry out. */
  public async uncategorize(lineId: number): Promise<BankLineView> {
    await this.uow.withTransaction((trx) =>
      this.uncategorizeWithin(lineId, trx),
    );
    return this.get(lineId);
  }

  /** Uncategorizes several lines, all of them or none. */
  public async uncategorizeMany(lineIds: number[]): Promise<BankLineView[]> {
    await this.uow.withTransaction(async (trx) => {
      for (const lineId of lineIds) await this.uncategorizeWithin(lineId, trx);
    });
    return this.views(lineIds);
  }

  public async setMemo(
    lineId: number,
    memo: string | null | undefined,
  ): Promise<BankLineView> {
    await this.get(lineId);
    await this.uow.withTransaction((trx) =>
      trx(LINES)
        .where({ id: lineId })
        .update({ memo: memo?.trim() ? memo : null, updatedAt: trx.fn.now() }),
    );
    return this.get(lineId);
  }

  /**
   * Finds the accounts that parts name by a value of their metadata. Read
   * before the change's transaction, as the chart is.
   */
  private async accountResolver(
    dtos: CategorizeBankLineDto[],
  ): Promise<(named: { key: string; value: string }) => number> {
    const asked = dtos.some((dto) =>
      (dto.parts ?? []).some((part) => part.accountMetadata),
    );
    let metadata: Array<[number, Record<string, unknown>]> = [];

    if (asked) {
      const nodes = await this.tree.list();
      const found = await this.metadata.getMany(
        ExtRecordKind.Account,
        nodes.map((node) => node.accountId),
      );
      // Of two accounts carrying one value, the first made answers to it.
      metadata = [...found.entries()].sort(([a], [b]) => a - b) as Array<
        [number, Record<string, unknown>]
      >;
    }
    return (named) => {
      const match = metadata.find(
        ([, data]) => data?.[named.key] === named.value,
      );
      if (!match) {
        throw new ServiceError(
          'account_not_found',
          'An account was not found.',
          { accountMetadata: { key: named.key, value: named.value } },
          HttpStatus.NOT_FOUND,
        );
      }
      return match[0];
    };
  }

  /** The line and its bank account, the line's row held for the change. */
  private async held(lineId: number, trx: Knex.Transaction) {
    const line = Number.isInteger(lineId)
      ? await trx(LINES)
          .where({ id: lineId })
          .whereNull('removedAt')
          .forUpdate()
          .first()
      : null;
    if (!line) throw this.notFound(lineId);

    const bankAccount = await trx(ACCOUNTS)
      .where({ id: line.bankAccountId })
      .first();
    if (!bankAccount?.confirmedAt || bankAccount.archivedAt) {
      throw new ServiceError(
        BANK_ERRORS.BANK_ACCOUNT_NOT_ACTIVE,
        "The line's bank account is not confirmed, or is archived.",
        { bankAccountId: Number(line.bankAccountId) },
      );
    }
    return { line, bankAccount };
  }

  private async categorizeWithin(
    lineId: number,
    dto: CategorizeBankLineDto,
    resolve: (named: { key: string; value: string }) => number,
    trx: Knex.Transaction,
  ): Promise<void> {
    const parts = dto.parts ?? [];
    const exclusion = dto.exclusionType ?? null;

    if (parts.length > 0 === (exclusion !== null)) {
      throw new ServiceError(
        BANK_ERRORS.BANK_CATEGORIZATION_ONE_KIND,
        'A bank line is given the accounts it belongs to, or a reason it belongs to none.',
      );
    }
    const { line, bankAccount } = await this.held(lineId, trx);
    const lineCents = toCents(String(line.amount));
    const whole = abs(lineCents);
    await this.lock.assertOpen([line.postedOn], trx);

    const resolved = parts.map((part, index) => {
      const byId = part.accountId !== null && part.accountId !== undefined;
      const byName = Boolean(part.accountMetadata);

      if (byId === byName) {
        throw new ServiceError(
          BANK_ERRORS.BANK_PART_ACCOUNT_NAMED_ONCE,
          'A part names its account by id or by a value of its metadata, one of the two.',
          { part: index },
        );
      }
      const cents =
        part.amount !== null && part.amount !== undefined
          ? toCents(part.amount)
          : parts.length === 1
            ? whole
            : 0n;
      return {
        accountId: byId
          ? Number(part.accountId)
          : resolve(part.accountMetadata),
        cents,
      };
    });

    if (resolved.length > 0) {
      const total = resolved.reduce((sum, part) => sum + part.cents, 0n);
      if (total !== whole || resolved.some((part) => part.cents <= 0n)) {
        throw new ServiceError(
          BANK_ERRORS.BANK_PARTS_NOT_BALANCED,
          'The parts must each be above zero and add up to the line.',
          { amount: fromCents(whole), parts: fromCents(total) },
        );
      }
      const own = Number(bankAccount.accountId);
      if (resolved.some((part) => part.accountId === own)) {
        throw new ServiceError(
          BANK_ERRORS.BANK_PART_OWN_ACCOUNT,
          "A bank line cannot be categorized to its own bank account's ledger account.",
          { accountId: own },
        );
      }
      await this.accounts.assertPostable(
        resolved.map((part) => part.accountId),
      );
    }

    await trx(PARTS).where({ lineId }).delete();
    for (const [index, part] of resolved.entries()) {
      await trx(PARTS).insert({
        lineId,
        position: index + 1,
        accountId: part.accountId,
        amount: fromCents(part.cents),
      });
    }
    await trx(LINES)
      .where({ id: lineId })
      .update({
        status:
          exclusion !== null
            ? 'excluded'
            : resolved.length > 1
              ? 'split'
              : 'categorized',
        exclusionType: exclusion,
        categorizedAt: trx.fn.now(),
        updatedAt: trx.fn.now(),
      });

    // Money in is a debit on the bank account's ledger account, for a card
    // as for a deposit account: a card's purchase is a credit on what is
    // owed. Each part takes the other side.
    const way = lineCents < 0n ? -1n : 1n;
    const note = line.description ?? line.counterparty ?? null;
    const rows: Posting[] =
      resolved.length === 0
        ? []
        : [
            {
              accountId: Number(bankAccount.accountId),
              cents: lineCents,
              postedOn: line.postedOn,
              basis: null,
              note,
            },
            ...resolved.map((part, index) => ({
              accountId: part.accountId,
              cents: -way * part.cents,
              postedOn: line.postedOn,
              basis: null,
              lineIndex: index + 1,
              note,
            })),
          ];
    await this.postings.replace(
      {
        referenceType: BANK_LINE_REFERENCE,
        referenceId: lineId,
        currencyCode: await this.currency(),
      },
      rows,
      trx,
    );
  }

  private async uncategorizeWithin(
    lineId: number,
    trx: Knex.Transaction,
  ): Promise<void> {
    const { line } = await this.held(lineId, trx);
    if (line.status === 'uncategorized') return;

    // An excluded line posted nothing, so the lock has nothing to guard.
    if (line.status !== 'excluded') {
      await this.lock.assertOpen([line.postedOn], trx);
    }
    await this.postings.remove(BANK_LINE_REFERENCE, lineId, trx);
    await trx(PARTS).where({ lineId }).delete();
    await trx(LINES).where({ id: lineId }).update({
      status: 'uncategorized',
      exclusionType: null,
      categorizedAt: null,
      updatedAt: trx.fn.now(),
    });
  }

  private async currency(): Promise<string> {
    const workspace = await this.workspaces.findByOrganization(
      this.cls.get('organizationId'),
    );
    return workspace?.baseCurrency;
  }

  // ----------------------------------------------------------- views --

  private async views(lineIds: number[]): Promise<BankLineView[]> {
    if (lineIds.length === 0) return [];

    const knex = this.tenantKnex();
    const rows = await this.scope(knex)
      .whereIn('l.id', lineIds)
      .select('l.*', 'b.name as bankAccountName', 'b.mask as bankAccountMask');
    const parts = await knex(PARTS)
      .whereIn('lineId', lineIds)
      .orderBy([{ column: 'lineId' }, { column: 'position' }]);
    const briefs = await this.accounts.briefs(
      parts.map((part: any) => Number(part.accountId)),
    );
    const partsOf = new Map<number, any[]>();
    parts.forEach((part: any) => {
      const list = partsOf.get(Number(part.lineId)) ?? [];
      list.push(part);
      partsOf.set(Number(part.lineId), list);
    });
    const rowById = new Map<number, any>(
      rows.map((row: any) => [Number(row.id), row]),
    );

    return lineIds
      .filter((id) => rowById.has(id))
      .map((id) => {
        const row = rowById.get(id);
        const cents = toCents(String(row.amount));

        return {
          id,
          bankAccountId: Number(row.bankAccountId),
          bankAccountName: row.bankAccountName,
          bankAccountMask: row.bankAccountMask ?? null,
          postedOn: row.postedOn,
          amount: fromCents(abs(cents)),
          direction: cents < 0n ? ('outflow' as const) : ('inflow' as const),
          description: row.description ?? null,
          counterparty: row.counterparty ?? null,
          memo: row.memo ?? null,
          status: row.status,
          exclusionType: row.exclusionType ?? null,
          parts: (partsOf.get(id) ?? []).map((part) => ({
            account: briefs.get(Number(part.accountId)) ?? null,
            amount: fromCents(toCents(String(part.amount))),
          })),
          categorizedAt: toIso(row.categorizedAt),
          createdAt: toIso(row.createdAt),
        };
      });
  }
}
