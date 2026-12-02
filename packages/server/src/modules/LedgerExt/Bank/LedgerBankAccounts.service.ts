import { Knex } from 'knex';
import { HttpStatus, Inject, Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ClsService } from 'nestjs-cls';
import { CountryCode, PlaidApi, Products } from 'plaid';
import { ServiceError } from '@/modules/Items/ServiceError';
import { PLAID_CLIENT } from '@/modules/Plaid/Plaid.module';
import { SIMULATED_PLAID_ENV } from '@/modules/Plaid/SimulatedPlaid';
import { TENANCY_DB_CONNECTION } from '@/modules/Tenancy/TenancyDB/TenancyDB.constants';
import { ExtUnitOfWork } from '../common/ExtUnitOfWork.service';
import { isDuplicateKey } from '../common/dbErrors';
import { fromCents, toCents } from '../common/money';
import {
  LedgerAccountBrief,
  LedgerAccountsService,
} from '../Accounts/LedgerAccounts.service';
import { toIso } from '../Trade/TradePaymentViews.service';
import {
  BANK_ERRORS,
  BANK_FIRST_SYNC_TRIES,
  BANK_FIRST_SYNC_WAIT_MS,
  BANK_SYNC_STALE_MS,
  BankAccountType,
} from './bank.constants';
import { ExchangeBankLinkDto } from './LedgerBank.dto';

const CONNECTIONS = 'ext_bank_connections';
const ACCOUNTS = 'ext_bank_accounts';
const LINES = 'ext_bank_lines';

export interface BankAccountView {
  id: number;
  /** `plaid` for an account a connection brought. */
  source: 'plaid' | 'manual';
  name: string;
  mask: string | null;
  institutionName: string | null;
  accountType: BankAccountType;
  /** The ledger account the bank account's lines post to. */
  account: LedgerAccountBrief | null;
  /** What the ledger account holds: debits less credits. */
  ledgerBalance: string;
  /** What the bank last reported, and when. */
  bankBalance: string | null;
  bankBalanceAt: string | null;
  /** Lines are held back until the account is confirmed. */
  confirmedAt: string | null;
  excludedAt: string | null;
  archivedAt: string | null;
  connection: {
    itemId: string;
    lastSyncedAt: string | null;
    needsRepairAt: string | null;
    errorCode: string | null;
  } | null;
  createdAt: string | null;
}

export interface BankSyncCounts {
  added: number;
  changed: number;
  removed: number;
}

const pause = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

/** A decimal string of a number the bank sent, to the cent. */
const money = (value: number): string =>
  fromCents(BigInt(Math.round(value * 100)));

/**
 * Bank connections and the accounts they bring.
 *
 * A connection is one login at one institution, made through Plaid Link. Each
 * checking, savings or card account under it becomes a bank account here,
 * with a ledger account of its own. Its lines are read from Plaid by cursor:
 * each read takes what was added, changed or removed since the last.
 */
@Injectable()
export class LedgerBankAccountsService {
  private readonly logger = new Logger(LedgerBankAccountsService.name);
  /** Reads of the bank under way in this process, by organization and connection. */
  private static readonly syncing = new Map<string, Promise<BankSyncCounts>>();

  constructor(
    @Inject(TENANCY_DB_CONNECTION)
    private readonly tenantKnex: () => Knex,
    @Inject(PLAID_CLIENT)
    private readonly plaid: PlaidApi,
    private readonly config: ConfigService,
    private readonly cls: ClsService,
    private readonly uow: ExtUnitOfWork,
    private readonly accounts: LedgerAccountsService,
  ) {}

  // ------------------------------------------------------------ Plaid --

  private assertConfigured(): void {
    // The simulated bank of test mode needs no keys.
    if (this.config.get('plaid.env') === SIMULATED_PLAID_ENV) return;
    if (
      !this.config.get('plaid.clientId') ||
      !this.config.get('plaid.secret')
    ) {
      throw new ServiceError(
        BANK_ERRORS.PLAID_NOT_CONFIGURED,
        'Bank connections are not set up on this server.',
      );
    }
  }

  /** Runs a call to Plaid, turning its refusal into one of ours. */
  private async ask<T>(work: () => Promise<{ data: T }>): Promise<T> {
    this.assertConfigured();
    try {
      return (await work()).data;
    } catch (error: any) {
      const body = error?.response?.data;
      if (!body?.error_code) throw error;

      throw new ServiceError(
        BANK_ERRORS.PLAID_REFUSED,
        body.error_message || 'The bank connection was refused.',
        { plaidCode: body.error_code, plaidType: body.error_type ?? null },
      );
    }
  }

  /**
   * A token that opens Plaid Link. With a connection named, Link opens to
   * repair that connection instead of making a new one.
   */
  public async linkToken(
    itemId?: string | null,
  ): Promise<{ linkToken: string }> {
    const connection = itemId ? await this.connectionByItem(itemId) : null;
    const organizationId = String(this.cls.get('organizationId'));
    const created = await this.ask(() =>
      this.plaid.linkTokenCreate({
        user: { client_user_id: organizationId },
        client_name: this.config.get('plaid.clientName'),
        country_codes: [CountryCode.Us],
        language: 'en',
        ...(connection
          ? { access_token: connection.accessToken }
          : { products: [Products.Transactions] }),
      }),
    );
    return { linkToken: created.link_token };
  }

  /**
   * Finishes a connection made in Plaid Link: keeps its access, makes a bank
   * account for each account it brings, and reads its first lines.
   */
  public async exchange(dto: ExchangeBankLinkDto): Promise<BankAccountView[]> {
    const exchanged = await this.ask(() =>
      this.plaid.itemPublicTokenExchange({ public_token: dto.publicToken }),
    );
    const found = await this.ask(() =>
      this.plaid.accountsGet({ access_token: exchanged.access_token }),
    );
    const institutionId =
      dto.institutionId ?? found.item?.institution_id ?? null;
    let institutionName = dto.institutionName ?? null;

    if (!institutionName && institutionId) {
      institutionName = await this.ask(() =>
        this.plaid.institutionsGetById({
          institution_id: institutionId,
          country_codes: [CountryCode.Us],
        }),
      )
        .then((res) => res.institution?.name ?? null)
        .catch(() => null);
    }

    const connectionId = await this.uow.withTransaction(async (trx) => {
      const existing = await trx(CONNECTIONS)
        .where({ plaidItemId: exchanged.item_id })
        .first();
      let id: number;

      if (existing) {
        id = Number(existing.id);
        await trx(CONNECTIONS).where({ id }).update({
          accessToken: exchanged.access_token,
          needsRepairAt: null,
          errorCode: null,
          removedAt: null,
          updatedAt: trx.fn.now(),
        });
      } else {
        [id] = await trx(CONNECTIONS).insert({
          plaidItemId: exchanged.item_id,
          accessToken: exchanged.access_token,
          institutionId,
          institutionName,
          createdAt: trx.fn.now(),
          updatedAt: trx.fn.now(),
        });
      }
      await this.takeAccounts(id, institutionName, found.accounts, trx);
      return id;
    });

    // The bank hands a new connection's lines over a moment after it is
    // made. A failure here leaves the connection made; a later read of the
    // lines tries again.
    for (let attempt = 1; attempt <= BANK_FIRST_SYNC_TRIES; attempt += 1) {
      try {
        const counts = await this.sync(connectionId);
        if (counts.added > 0) break;
      } catch (error: any) {
        this.logger.warn(
          `The first read of connection ${connectionId} failed: ${error?.message}`,
        );
        break;
      }
      if (attempt < BANK_FIRST_SYNC_TRIES) await pause(BANK_FIRST_SYNC_WAIT_MS);
    }
    const rows = await this.tenantKnex()(ACCOUNTS)
      .where({ connectionId })
      .select('id');
    return this.views(rows.map((row: any) => Number(row.id)));
  }

  /**
   * Makes a bank account for each account of a connection that has none yet.
   * Only deposit accounts and cards are taken: a loan or an investment
   * account is not a feed of bank lines.
   */
  private async takeAccounts(
    connectionId: number,
    institutionName: string | null,
    plaidAccounts: any[],
    trx: Knex.Transaction,
  ): Promise<void> {
    for (const plaidAccount of plaidAccounts) {
      const type = String(plaidAccount.type);
      if (type !== 'depository' && type !== 'credit') continue;

      const existing = await trx(ACCOUNTS)
        .where({ plaidAccountId: plaidAccount.account_id })
        .first();
      const balance =
        typeof plaidAccount.balances?.current === 'number'
          ? money(plaidAccount.balances.current)
          : null;

      if (existing) {
        await trx(ACCOUNTS)
          .where({ id: existing.id })
          .update({
            connectionId,
            ...(balance !== null
              ? { bankBalance: balance, bankBalanceAt: trx.fn.now() }
              : {}),
            updatedAt: trx.fn.now(),
          });
        continue;
      }
      const accountType: BankAccountType = type === 'credit' ? 'card' : 'bank';
      const name = [
        institutionName,
        plaidAccount.name,
        plaidAccount.mask ? `(${plaidAccount.mask})` : null,
      ]
        .filter(Boolean)
        .join(' ')
        .slice(0, 255);
      const accountId = await this.accounts.createWithin(
        {
          name,
          accountType: accountType === 'card' ? 'credit-card' : 'bank',
          parentAccountId: await this.accounts.rootOf(
            accountType === 'card' ? 'liability' : 'asset',
            trx,
          ),
        },
        trx,
      );
      await trx(ACCOUNTS).insert({
        connectionId,
        plaidAccountId: plaidAccount.account_id,
        name: String(plaidAccount.name ?? 'Account').slice(0, 255),
        mask: plaidAccount.mask ?? null,
        institutionName,
        accountType,
        accountId,
        bankBalance: balance,
        bankBalanceAt: balance !== null ? trx.fn.now() : null,
        createdAt: trx.fn.now(),
        updatedAt: trx.fn.now(),
      });
    }
  }

  /**
   * Reads what a connection's bank has added, changed or removed since the
   * last read. One read of a connection runs at a time; a second caller
   * waits for the first and takes its answer.
   */
  public sync(connectionId: number): Promise<BankSyncCounts> {
    const key = `${this.cls.get('organizationId')}:${connectionId}`;
    const running = LedgerBankAccountsService.syncing.get(key);
    if (running) return running;

    const run = this.syncOnce(connectionId).finally(() =>
      LedgerBankAccountsService.syncing.delete(key),
    );
    LedgerBankAccountsService.syncing.set(key, run);
    return run;
  }

  private async syncOnce(connectionId: number): Promise<BankSyncCounts> {
    const knex = this.tenantKnex();
    const connection = await knex(CONNECTIONS)
      .where({ id: connectionId })
      .whereNull('removedAt')
      .first();

    if (!connection) {
      throw new ServiceError(
        BANK_ERRORS.BANK_CONNECTION_NOT_FOUND,
        'The bank connection was not found.',
        { connectionId },
        HttpStatus.NOT_FOUND,
      );
    }
    const added: any[] = [];
    const modified: any[] = [];
    const removed: string[] = [];
    let plaidAccounts: any[] = [];
    let cursor: string | undefined = connection.syncCursor ?? undefined;

    try {
      for (let more = true; more; ) {
        const page = await this.ask(() =>
          this.plaid.transactionsSync({
            access_token: connection.accessToken,
            cursor,
            count: 500,
          }),
        );
        added.push(...page.added);
        modified.push(...page.modified);
        removed.push(...page.removed.map((r: any) => r.transaction_id));
        plaidAccounts = (page as any).accounts ?? plaidAccounts;
        cursor = page.next_cursor;
        more = page.has_more;
      }
    } catch (error: any) {
      const plaidCode = error?.payload?.plaidCode ?? null;
      await knex(CONNECTIONS)
        .where({ id: connectionId })
        .update({
          errorCode: plaidCode ?? 'SYNC_FAILED',
          // The login at the bank no longer works: a person must repair it.
          ...(plaidCode === 'ITEM_LOGIN_REQUIRED'
            ? { needsRepairAt: knex.fn.now() }
            : {}),
          updatedAt: knex.fn.now(),
        });
      throw error;
    }

    const counts: BankSyncCounts = { added: 0, changed: 0, removed: 0 };
    await this.uow.withTransaction(async (trx) => {
      counts.added = 0;
      counts.changed = 0;
      counts.removed = 0;

      const rows = await trx(ACCOUNTS).where({ connectionId });
      const byPlaidId = new Map<string, any>(
        rows.map((row: any) => [String(row.plaidAccountId), row]),
      );
      const fields = (t: any) => ({
        postedOn: String(t.date),
        // Plaid counts money leaving the account as positive.
        amount: money(-Number(t.amount)),
        description: t.name ? String(t.name).slice(0, 1000) : null,
        counterparty: t.merchant_name
          ? String(t.merchant_name).slice(0, 255)
          : null,
      });

      // A pending line is not kept: the bank replaces it with a posted one
      // under a new id.
      for (const t of [...added, ...modified]) {
        if (t.pending) continue;
        const account = byPlaidId.get(String(t.account_id));
        if (!account) continue;

        const existing = await trx(LINES)
          .where({ plaidTransactionId: t.transaction_id })
          .first();
        if (existing) {
          // A line a person has dealt with keeps what it was dealt with as.
          if (existing.status !== 'uncategorized') continue;
          await trx(LINES)
            .where({ id: existing.id })
            .update({ ...fields(t), removedAt: null, updatedAt: trx.fn.now() });
          counts.changed += 1;
          continue;
        }
        try {
          await trx(LINES).insert({
            bankAccountId: account.id,
            plaidTransactionId: t.transaction_id,
            ...fields(t),
            status: 'uncategorized',
            createdAt: trx.fn.now(),
            updatedAt: trx.fn.now(),
          });
          counts.added += 1;
        } catch (error) {
          if (!isDuplicateKey(error)) throw error;
        }
      }
      if (removed.length > 0) {
        counts.removed = await trx(LINES)
          .whereIn('plaidTransactionId', removed)
          .where({ status: 'uncategorized' })
          .whereNull('removedAt')
          .update({ removedAt: trx.fn.now(), updatedAt: trx.fn.now() });
      }
      for (const plaidAccount of plaidAccounts) {
        const account = byPlaidId.get(String(plaidAccount.account_id));
        if (!account || typeof plaidAccount.balances?.current !== 'number') {
          continue;
        }
        await trx(ACCOUNTS)
          .where({ id: account.id })
          .update({
            bankBalance: money(plaidAccount.balances.current),
            bankBalanceAt: trx.fn.now(),
            updatedAt: trx.fn.now(),
          });
      }
      await trx(CONNECTIONS)
        .where({ id: connectionId })
        .update({
          syncCursor: cursor ?? null,
          lastSyncedAt: trx.fn.now(),
          errorCode: null,
          needsRepairAt: null,
          updatedAt: trx.fn.now(),
        });
    });
    return counts;
  }

  /**
   * Brings every connection up to date. With `staleOnly`, only those whose
   * last read is old, or that have no line yet. A connection that fails is
   * logged and left for the next read; the others go on.
   */
  public async syncAll(
    options: { staleOnly?: boolean } = {},
  ): Promise<BankSyncCounts> {
    const total: BankSyncCounts = { added: 0, changed: 0, removed: 0 };
    const knex = this.tenantKnex();
    const connections = await knex(CONNECTIONS).whereNull('removedAt');
    if (connections.length === 0) return total;

    const withLines = new Set<number>(
      (
        await knex(LINES)
          .join(ACCOUNTS, `${ACCOUNTS}.id`, `${LINES}.bank_account_id`)
          .whereNotNull(`${ACCOUNTS}.connection_id`)
          .distinct(`${ACCOUNTS}.connection_id as connectionId`)
      ).map((row: any) => Number(row.connectionId)),
    );
    for (const connection of connections) {
      const id = Number(connection.id);
      const last = connection.lastSyncedAt
        ? new Date(connection.lastSyncedAt).getTime()
        : 0;
      const fresh = Date.now() - last < BANK_SYNC_STALE_MS;
      // A login that needs repair cannot be read until a person repairs it.
      if (connection.needsRepairAt) continue;
      if (options.staleOnly && fresh && withLines.has(id)) continue;

      try {
        const counts = await this.sync(id);
        total.added += counts.added;
        total.changed += counts.changed;
        total.removed += counts.removed;
      } catch (error: any) {
        this.logger.warn(
          `The read of bank connection ${id} failed: ${error?.message}`,
        );
      }
    }
    return total;
  }

  /** Ends a connection at the bank and archives its accounts. Lines stay. */
  public async unlink(itemId: string): Promise<void> {
    const connection = await this.connectionByItem(itemId);

    await this.ask(() =>
      this.plaid.itemRemove({ access_token: connection.accessToken }),
    ).catch((error: any) => {
      // An access the bank has already ended is ended.
      if (error?.payload?.plaidCode !== 'ITEM_NOT_FOUND') throw error;
    });
    await this.uow.withTransaction(async (trx) => {
      await trx(CONNECTIONS)
        .where({ id: connection.id })
        .update({ removedAt: trx.fn.now(), updatedAt: trx.fn.now() });
      await trx(ACCOUNTS)
        .where({ connectionId: connection.id })
        .whereNull('archivedAt')
        .update({ archivedAt: trx.fn.now(), updatedAt: trx.fn.now() });
    });
  }

  private async connectionByItem(itemId: string): Promise<any> {
    const connection = await this.tenantKnex()(CONNECTIONS)
      .where({ plaidItemId: itemId })
      .whereNull('removedAt')
      .first();

    if (!connection) {
      throw new ServiceError(
        BANK_ERRORS.BANK_CONNECTION_NOT_FOUND,
        'The bank connection was not found.',
        { itemId },
        HttpStatus.NOT_FOUND,
      );
    }
    return connection;
  }

  // --------------------------------------------------------- accounts --

  public async list(): Promise<BankAccountView[]> {
    const rows = await this.tenantKnex()(ACCOUNTS).orderBy('id').select('id');
    return this.views(rows.map((row: any) => Number(row.id)));
  }

  public async get(bankAccountId: number): Promise<BankAccountView> {
    const [view] = Number.isInteger(bankAccountId)
      ? await this.views([bankAccountId])
      : [];

    if (!view) {
      throw new ServiceError(
        BANK_ERRORS.BANK_ACCOUNT_NOT_FOUND,
        'The bank account was not found.',
        { bankAccountId },
        HttpStatus.NOT_FOUND,
      );
    }
    return view;
  }

  /** Says the account is the business's: its lines are let through. */
  public confirm(bankAccountId: number): Promise<BankAccountView> {
    return this.mark(bankAccountId, (now) => ({
      confirmedAt: now,
      excludedAt: null,
    }));
  }

  /** Says the account is not the business's: its lines stay held back. */
  public exclude(bankAccountId: number): Promise<BankAccountView> {
    return this.mark(bankAccountId, (now) => ({
      excludedAt: now,
      confirmedAt: null,
    }));
  }

  /** Hides the account and stops its lines arriving. Lines it has stay. */
  public archive(bankAccountId: number): Promise<BankAccountView> {
    return this.mark(bankAccountId, (now) => ({ archivedAt: now }));
  }

  private async mark(
    bankAccountId: number,
    changes: (now: Knex.Raw) => Record<string, unknown>,
  ): Promise<BankAccountView> {
    await this.get(bankAccountId);
    await this.uow.withTransaction((trx) =>
      trx(ACCOUNTS)
        .where({ id: bankAccountId })
        .update({ ...changes(trx.fn.now()), updatedAt: trx.fn.now() }),
    );
    return this.get(bankAccountId);
  }

  private async views(bankAccountIds: number[]): Promise<BankAccountView[]> {
    if (bankAccountIds.length === 0) return [];

    const knex = this.tenantKnex();
    const rows = await knex(ACCOUNTS).whereIn('id', bankAccountIds);
    const accountIds = rows.map((row: any) => Number(row.accountId));
    const connectionIds = [
      ...new Set(
        rows
          .map((row: any) => row.connectionId)
          .filter((id: unknown) => id !== null && id !== undefined)
          .map(Number),
      ),
    ];
    const [briefs, sums, connections] = await Promise.all([
      this.accounts.briefs(accountIds),
      // A row counted on the cash basis alone has a twin on the accrual
      // basis, so those are left out.
      knex('accounts_transactions')
        .whereIn('accountId', accountIds)
        .where((q) => q.whereNull('basis').orWhere('basis', 'accrual'))
        .groupBy('accountId')
        .select('accountId')
        .sum({ debit: 'debit', credit: 'credit' }),
      connectionIds.length
        ? knex(CONNECTIONS).whereIn('id', connectionIds)
        : Promise.resolve([]),
    ]);
    const balanceOf = new Map<number, bigint>(
      sums.map((row: any) => [
        Number(row.accountId),
        toCents(String(row.debit ?? 0)) - toCents(String(row.credit ?? 0)),
      ]),
    );
    const connectionOf = new Map<number, any>(
      connections.map((row: any) => [Number(row.id), row]),
    );
    const rowById = new Map<number, any>(
      rows.map((row: any) => [Number(row.id), row]),
    );

    return bankAccountIds
      .filter((id) => rowById.has(id))
      .map((id) => {
        const row = rowById.get(id);
        const connection =
          row.connectionId !== null && row.connectionId !== undefined
            ? connectionOf.get(Number(row.connectionId))
            : null;

        return {
          id,
          source: connection ? ('plaid' as const) : ('manual' as const),
          name: row.name,
          mask: row.mask ?? null,
          institutionName: row.institutionName ?? null,
          accountType: row.accountType,
          account: briefs.get(Number(row.accountId)) ?? null,
          ledgerBalance: fromCents(balanceOf.get(Number(row.accountId)) ?? 0n),
          bankBalance:
            row.bankBalance !== null && row.bankBalance !== undefined
              ? fromCents(toCents(String(row.bankBalance)))
              : null,
          bankBalanceAt: toIso(row.bankBalanceAt),
          confirmedAt: toIso(row.confirmedAt),
          excludedAt: toIso(row.excludedAt),
          archivedAt: toIso(row.archivedAt),
          connection: connection
            ? {
                itemId: connection.plaidItemId,
                lastSyncedAt: toIso(connection.lastSyncedAt),
                needsRepairAt: toIso(connection.needsRepairAt),
                errorCode: connection.errorCode ?? null,
              }
            : null,
          createdAt: toIso(row.createdAt),
        };
      });
  }
}
