"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LedgerBankLinesService = void 0;
const common_1 = require("@nestjs/common");
const nestjs_cls_1 = require("nestjs-cls");
const ServiceError_1 = require("../../Items/ServiceError");
const TenancyDB_constants_1 = require("../../Tenancy/TenancyDB/TenancyDB.constants");
const ExtUnitOfWork_service_1 = require("../common/ExtUnitOfWork.service");
const ExtMetadata_service_1 = require("../common/ExtMetadata.service");
const LedgerPostings_service_1 = require("../common/LedgerPostings.service");
const money_1 = require("../common/money");
const timestamps_1 = require("../common/timestamps");
const LedgerExt_constants_1 = require("../LedgerExt.constants");
const ExtAccountTree_service_1 = require("../Accounts/ExtAccountTree.service");
const LedgerAccounts_service_1 = require("../Accounts/LedgerAccounts.service");
const ExtLock_service_1 = require("../Lock/ExtLock.service");
const LedgerWorkspaces_service_1 = require("../Workspaces/LedgerWorkspaces.service");
const TradePaymentViews_service_1 = require("../Trade/TradePaymentViews.service");
const bank_constants_1 = require("./bank.constants");
const LedgerBankAccounts_service_1 = require("./LedgerBankAccounts.service");
const ACCOUNTS = 'ext_bank_accounts';
const LINES = 'ext_bank_lines';
const PARTS = 'ext_bank_line_parts';
const abs = (value) => (value < 0n ? -value : value);
let LedgerBankLinesService = class LedgerBankLinesService {
    constructor(tenantKnex, cls, uow, postings, metadata, tree, accounts, lock, workspaces, bankAccounts) {
        this.tenantKnex = tenantKnex;
        this.cls = cls;
        this.uow = uow;
        this.postings = postings;
        this.metadata = metadata;
        this.tree = tree;
        this.accounts = accounts;
        this.lock = lock;
        this.workspaces = workspaces;
        this.bankAccounts = bankAccounts;
    }
    scope(db) {
        return db(`${LINES} as l`)
            .join(`${ACCOUNTS} as b`, 'b.id', 'l.bank_account_id')
            .whereNull('l.removed_at')
            .whereNotNull('b.confirmed_at')
            .whereNull('b.archived_at');
    }
    async list(query) {
        if (query.sync !== 'false') {
            await this.bankAccounts.syncAll({ staleOnly: true });
        }
        const { page, pageSize } = (0, bank_constants_1.bankPaging)(query);
        const knex = this.tenantKnex();
        const filtered = () => {
            const q = this.scope(knex);
            if (query.categorized === 'true') {
                q.whereNot('l.status', 'uncategorized');
            }
            else if (query.categorized === 'false') {
                q.where('l.status', 'uncategorized');
            }
            if (query.direction === 'inflow')
                q.where('l.amount', '>', 0);
            if (query.direction === 'outflow')
                q.where('l.amount', '<', 0);
            if (query.from)
                q.where('l.posted_on', '>=', (0, timestamps_1.toPlainDate)(query.from));
            if (query.to)
                q.where('l.posted_on', '<=', (0, timestamps_1.toPlainDate)(query.to));
            if (query.amountMin) {
                q.whereRaw('ABS(??) >= ?', [
                    'l.amount',
                    (0, money_1.fromCents)((0, money_1.toCents)(query.amountMin)),
                ]);
            }
            if (query.amountMax) {
                q.whereRaw('ABS(??) <= ?', [
                    'l.amount',
                    (0, money_1.fromCents)((0, money_1.toCents)(query.amountMax)),
                ]);
            }
            const ids = String(query.bankAccountIds ?? '')
                .split(',')
                .map((id) => Number(id))
                .filter((id) => Number.isInteger(id) && id > 0);
            if (ids.length > 0)
                q.whereIn('l.bank_account_id', ids);
            const text = String(query.q ?? '').trim();
            if (text) {
                const like = `%${text.replace(/[\\%_]/g, (c) => `\\${c}`)}%`;
                q.where((w) => w
                    .where('l.description', 'like', like)
                    .orWhere('l.counterparty', 'like', like)
                    .orWhere('l.memo', 'like', like));
            }
            return q;
        };
        const direction = String(query.order).toLowerCase() === 'asc' ? 'asc' : 'desc';
        const [{ total }] = await filtered().count({ total: '*' });
        const sorted = filtered();
        if (query.sortBy === 'amount') {
            sorted.orderByRaw(`ABS(??) ${direction}`, ['l.amount']);
        }
        else {
            sorted.orderBy('l.posted_on', direction);
        }
        const rows = await sorted
            .orderBy('l.id', direction)
            .limit(pageSize)
            .offset((page - 1) * pageSize)
            .select('l.id as id');
        return {
            data: await this.views(rows.map((row) => Number(row.id))),
            pagination: { total: Number(total), page, pageSize },
        };
    }
    async get(lineId) {
        const [view] = Number.isInteger(lineId) ? await this.views([lineId]) : [];
        if (!view)
            throw this.notFound(lineId);
        return view;
    }
    notFound(lineId) {
        return new ServiceError_1.ServiceError(bank_constants_1.BANK_ERRORS.BANK_LINE_NOT_FOUND, 'The bank line was not found.', { lineId }, common_1.HttpStatus.NOT_FOUND);
    }
    async categorize(lineId, dto) {
        const resolve = await this.accountResolver([dto]);
        await this.uow.withTransaction((trx) => this.categorizeWithin(lineId, dto, resolve, trx));
        return this.get(lineId);
    }
    async categorizeMany(items) {
        const resolve = await this.accountResolver(items);
        await this.uow.withTransaction(async (trx) => {
            for (const item of items) {
                await this.categorizeWithin(item.lineId, item, resolve, trx);
            }
        });
        return this.views(items.map((item) => item.lineId));
    }
    async uncategorize(lineId) {
        await this.uow.withTransaction((trx) => this.uncategorizeWithin(lineId, trx));
        return this.get(lineId);
    }
    async uncategorizeMany(lineIds) {
        await this.uow.withTransaction(async (trx) => {
            for (const lineId of lineIds)
                await this.uncategorizeWithin(lineId, trx);
        });
        return this.views(lineIds);
    }
    async setMemo(lineId, memo) {
        await this.get(lineId);
        await this.uow.withTransaction((trx) => trx(LINES)
            .where({ id: lineId })
            .update({ memo: memo?.trim() ? memo : null, updatedAt: trx.fn.now() }));
        return this.get(lineId);
    }
    async accountResolver(dtos) {
        const asked = dtos.some((dto) => (dto.parts ?? []).some((part) => part.accountMetadata));
        let metadata = [];
        if (asked) {
            const nodes = await this.tree.list();
            const found = await this.metadata.getMany(LedgerExt_constants_1.ExtRecordKind.Account, nodes.map((node) => node.accountId));
            metadata = [...found.entries()].sort(([a], [b]) => a - b);
        }
        return (named) => {
            const match = metadata.find(([, data]) => data?.[named.key] === named.value);
            if (!match) {
                throw new ServiceError_1.ServiceError('account_not_found', 'An account was not found.', { accountMetadata: { key: named.key, value: named.value } }, common_1.HttpStatus.NOT_FOUND);
            }
            return match[0];
        };
    }
    async held(lineId, trx) {
        const line = Number.isInteger(lineId)
            ? await trx(LINES)
                .where({ id: lineId })
                .whereNull('removedAt')
                .forUpdate()
                .first()
            : null;
        if (!line)
            throw this.notFound(lineId);
        const bankAccount = await trx(ACCOUNTS)
            .where({ id: line.bankAccountId })
            .first();
        if (!bankAccount?.confirmedAt || bankAccount.archivedAt) {
            throw new ServiceError_1.ServiceError(bank_constants_1.BANK_ERRORS.BANK_ACCOUNT_NOT_ACTIVE, "The line's bank account is not confirmed, or is archived.", { bankAccountId: Number(line.bankAccountId) });
        }
        return { line, bankAccount };
    }
    async categorizeWithin(lineId, dto, resolve, trx) {
        const parts = dto.parts ?? [];
        const exclusion = dto.exclusionType ?? null;
        if (parts.length > 0 === (exclusion !== null)) {
            throw new ServiceError_1.ServiceError(bank_constants_1.BANK_ERRORS.BANK_CATEGORIZATION_ONE_KIND, 'A bank line is given the accounts it belongs to, or a reason it belongs to none.');
        }
        const { line, bankAccount } = await this.held(lineId, trx);
        const lineCents = (0, money_1.toCents)(String(line.amount));
        const whole = abs(lineCents);
        await this.lock.assertOpen([line.postedOn], trx);
        const resolved = parts.map((part, index) => {
            const byId = part.accountId !== null && part.accountId !== undefined;
            const byName = Boolean(part.accountMetadata);
            if (byId === byName) {
                throw new ServiceError_1.ServiceError(bank_constants_1.BANK_ERRORS.BANK_PART_ACCOUNT_NAMED_ONCE, 'A part names its account by id or by a value of its metadata, one of the two.', { part: index });
            }
            const cents = part.amount !== null && part.amount !== undefined
                ? (0, money_1.toCents)(part.amount)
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
                throw new ServiceError_1.ServiceError(bank_constants_1.BANK_ERRORS.BANK_PARTS_NOT_BALANCED, 'The parts must each be above zero and add up to the line.', { amount: (0, money_1.fromCents)(whole), parts: (0, money_1.fromCents)(total) });
            }
            const own = Number(bankAccount.accountId);
            if (resolved.some((part) => part.accountId === own)) {
                throw new ServiceError_1.ServiceError(bank_constants_1.BANK_ERRORS.BANK_PART_OWN_ACCOUNT, "A bank line cannot be categorized to its own bank account's ledger account.", { accountId: own });
            }
            await this.accounts.assertPostable(resolved.map((part) => part.accountId));
        }
        await trx(PARTS).where({ lineId }).delete();
        for (const [index, part] of resolved.entries()) {
            await trx(PARTS).insert({
                lineId,
                position: index + 1,
                accountId: part.accountId,
                amount: (0, money_1.fromCents)(part.cents),
            });
        }
        await trx(LINES)
            .where({ id: lineId })
            .update({
            status: exclusion !== null
                ? 'excluded'
                : resolved.length > 1
                    ? 'split'
                    : 'categorized',
            exclusionType: exclusion,
            categorizedAt: trx.fn.now(),
            updatedAt: trx.fn.now(),
        });
        const way = lineCents < 0n ? -1n : 1n;
        const note = line.description ?? line.counterparty ?? null;
        const rows = resolved.length === 0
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
        await this.postings.replace({
            referenceType: bank_constants_1.BANK_LINE_REFERENCE,
            referenceId: lineId,
            currencyCode: await this.currency(),
        }, rows, trx);
    }
    async uncategorizeWithin(lineId, trx) {
        const { line } = await this.held(lineId, trx);
        if (line.status === 'uncategorized')
            return;
        if (line.status !== 'excluded') {
            await this.lock.assertOpen([line.postedOn], trx);
        }
        await this.postings.remove(bank_constants_1.BANK_LINE_REFERENCE, lineId, trx);
        await trx(PARTS).where({ lineId }).delete();
        await trx(LINES).where({ id: lineId }).update({
            status: 'uncategorized',
            exclusionType: null,
            categorizedAt: null,
            updatedAt: trx.fn.now(),
        });
    }
    async currency() {
        const workspace = await this.workspaces.findByOrganization(this.cls.get('organizationId'));
        return workspace?.baseCurrency;
    }
    async views(lineIds) {
        if (lineIds.length === 0)
            return [];
        const knex = this.tenantKnex();
        const rows = await this.scope(knex)
            .whereIn('l.id', lineIds)
            .select('l.*', 'b.name as bankAccountName', 'b.mask as bankAccountMask');
        const parts = await knex(PARTS)
            .whereIn('lineId', lineIds)
            .orderBy([{ column: 'lineId' }, { column: 'position' }]);
        const briefs = await this.accounts.briefs(parts.map((part) => Number(part.accountId)));
        const partsOf = new Map();
        parts.forEach((part) => {
            const list = partsOf.get(Number(part.lineId)) ?? [];
            list.push(part);
            partsOf.set(Number(part.lineId), list);
        });
        const rowById = new Map(rows.map((row) => [Number(row.id), row]));
        return lineIds
            .filter((id) => rowById.has(id))
            .map((id) => {
            const row = rowById.get(id);
            const cents = (0, money_1.toCents)(String(row.amount));
            return {
                id,
                bankAccountId: Number(row.bankAccountId),
                bankAccountName: row.bankAccountName,
                bankAccountMask: row.bankAccountMask ?? null,
                postedOn: row.postedOn,
                amount: (0, money_1.fromCents)(abs(cents)),
                direction: cents < 0n ? 'outflow' : 'inflow',
                description: row.description ?? null,
                counterparty: row.counterparty ?? null,
                memo: row.memo ?? null,
                status: row.status,
                exclusionType: row.exclusionType ?? null,
                parts: (partsOf.get(id) ?? []).map((part) => ({
                    account: briefs.get(Number(part.accountId)) ?? null,
                    amount: (0, money_1.fromCents)((0, money_1.toCents)(String(part.amount))),
                })),
                categorizedAt: (0, TradePaymentViews_service_1.toIso)(row.categorizedAt),
                createdAt: (0, TradePaymentViews_service_1.toIso)(row.createdAt),
            };
        });
    }
};
exports.LedgerBankLinesService = LedgerBankLinesService;
exports.LedgerBankLinesService = LedgerBankLinesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [Function, nestjs_cls_1.ClsService,
        ExtUnitOfWork_service_1.ExtUnitOfWork,
        LedgerPostings_service_1.LedgerPostingsService,
        ExtMetadata_service_1.ExtMetadataService,
        ExtAccountTree_service_1.ExtAccountTreeService,
        LedgerAccounts_service_1.LedgerAccountsService,
        ExtLock_service_1.ExtLockService,
        LedgerWorkspaces_service_1.LedgerWorkspacesService,
        LedgerBankAccounts_service_1.LedgerBankAccountsService])
], LedgerBankLinesService);
//# sourceMappingURL=LedgerBankLines.service.js.map