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
var LedgerBankAccountsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.LedgerBankAccountsService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const nestjs_cls_1 = require("nestjs-cls");
const plaid_1 = require("plaid");
const ServiceError_1 = require("../../Items/ServiceError");
const Plaid_module_1 = require("../../Plaid/Plaid.module");
const SimulatedPlaid_1 = require("../../Plaid/SimulatedPlaid");
const TenancyDB_constants_1 = require("../../Tenancy/TenancyDB/TenancyDB.constants");
const ExtUnitOfWork_service_1 = require("../common/ExtUnitOfWork.service");
const dbErrors_1 = require("../common/dbErrors");
const money_1 = require("../common/money");
const LedgerAccounts_service_1 = require("../Accounts/LedgerAccounts.service");
const TradePaymentViews_service_1 = require("../Trade/TradePaymentViews.service");
const bank_constants_1 = require("./bank.constants");
const CONNECTIONS = 'ext_bank_connections';
const ACCOUNTS = 'ext_bank_accounts';
const LINES = 'ext_bank_lines';
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const money = (value) => (0, money_1.fromCents)(BigInt(Math.round(value * 100)));
let LedgerBankAccountsService = LedgerBankAccountsService_1 = class LedgerBankAccountsService {
    constructor(tenantKnex, plaid, config, cls, uow, accounts) {
        this.tenantKnex = tenantKnex;
        this.plaid = plaid;
        this.config = config;
        this.cls = cls;
        this.uow = uow;
        this.accounts = accounts;
        this.logger = new common_1.Logger(LedgerBankAccountsService_1.name);
    }
    assertConfigured() {
        if (this.config.get('plaid.env') === SimulatedPlaid_1.SIMULATED_PLAID_ENV)
            return;
        if (!this.config.get('plaid.clientId') ||
            !this.config.get('plaid.secret')) {
            throw new ServiceError_1.ServiceError(bank_constants_1.BANK_ERRORS.PLAID_NOT_CONFIGURED, 'Bank connections are not set up on this server.');
        }
    }
    async ask(work) {
        this.assertConfigured();
        try {
            return (await work()).data;
        }
        catch (error) {
            const body = error?.response?.data;
            if (!body?.error_code)
                throw error;
            throw new ServiceError_1.ServiceError(bank_constants_1.BANK_ERRORS.PLAID_REFUSED, body.error_message || 'The bank connection was refused.', { plaidCode: body.error_code, plaidType: body.error_type ?? null });
        }
    }
    async linkToken(itemId) {
        const connection = itemId ? await this.connectionByItem(itemId) : null;
        const organizationId = String(this.cls.get('organizationId'));
        const created = await this.ask(() => this.plaid.linkTokenCreate({
            user: { client_user_id: organizationId },
            client_name: this.config.get('plaid.clientName'),
            country_codes: [plaid_1.CountryCode.Us],
            language: 'en',
            ...(connection
                ? { access_token: connection.accessToken }
                : { products: [plaid_1.Products.Transactions] }),
        }));
        return { linkToken: created.link_token };
    }
    async exchange(dto) {
        const exchanged = await this.ask(() => this.plaid.itemPublicTokenExchange({ public_token: dto.publicToken }));
        const found = await this.ask(() => this.plaid.accountsGet({ access_token: exchanged.access_token }));
        const institutionId = dto.institutionId ?? found.item?.institution_id ?? null;
        let institutionName = dto.institutionName ?? null;
        if (!institutionName && institutionId) {
            institutionName = await this.ask(() => this.plaid.institutionsGetById({
                institution_id: institutionId,
                country_codes: [plaid_1.CountryCode.Us],
            }))
                .then((res) => res.institution?.name ?? null)
                .catch(() => null);
        }
        const connectionId = await this.uow.withTransaction(async (trx) => {
            const existing = await trx(CONNECTIONS)
                .where({ plaidItemId: exchanged.item_id })
                .first();
            let id;
            if (existing) {
                id = Number(existing.id);
                await trx(CONNECTIONS).where({ id }).update({
                    accessToken: exchanged.access_token,
                    needsRepairAt: null,
                    errorCode: null,
                    removedAt: null,
                    updatedAt: trx.fn.now(),
                });
            }
            else {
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
        for (let attempt = 1; attempt <= bank_constants_1.BANK_FIRST_SYNC_TRIES; attempt += 1) {
            try {
                const counts = await this.sync(connectionId);
                if (counts.added > 0)
                    break;
            }
            catch (error) {
                this.logger.warn(`The first read of connection ${connectionId} failed: ${error?.message}`);
                break;
            }
            if (attempt < bank_constants_1.BANK_FIRST_SYNC_TRIES)
                await pause(bank_constants_1.BANK_FIRST_SYNC_WAIT_MS);
        }
        const rows = await this.tenantKnex()(ACCOUNTS)
            .where({ connectionId })
            .select('id');
        return this.views(rows.map((row) => Number(row.id)));
    }
    async takeAccounts(connectionId, institutionName, plaidAccounts, trx) {
        for (const plaidAccount of plaidAccounts) {
            const type = String(plaidAccount.type);
            if (type !== 'depository' && type !== 'credit')
                continue;
            const existing = await trx(ACCOUNTS)
                .where({ plaidAccountId: plaidAccount.account_id })
                .first();
            const balance = typeof plaidAccount.balances?.current === 'number'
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
            const accountType = type === 'credit' ? 'card' : 'bank';
            const name = [
                institutionName,
                plaidAccount.name,
                plaidAccount.mask ? `(${plaidAccount.mask})` : null,
            ]
                .filter(Boolean)
                .join(' ')
                .slice(0, 255);
            const accountId = await this.accounts.createWithin({
                name,
                accountType: accountType === 'card' ? 'credit-card' : 'bank',
                parentAccountId: await this.accounts.rootOf(accountType === 'card' ? 'liability' : 'asset', trx),
            }, trx);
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
    sync(connectionId) {
        const key = `${this.cls.get('organizationId')}:${connectionId}`;
        const running = LedgerBankAccountsService_1.syncing.get(key);
        if (running)
            return running;
        const run = this.syncOnce(connectionId).finally(() => LedgerBankAccountsService_1.syncing.delete(key));
        LedgerBankAccountsService_1.syncing.set(key, run);
        return run;
    }
    async syncOnce(connectionId) {
        const knex = this.tenantKnex();
        const connection = await knex(CONNECTIONS)
            .where({ id: connectionId })
            .whereNull('removedAt')
            .first();
        if (!connection) {
            throw new ServiceError_1.ServiceError(bank_constants_1.BANK_ERRORS.BANK_CONNECTION_NOT_FOUND, 'The bank connection was not found.', { connectionId }, common_1.HttpStatus.NOT_FOUND);
        }
        const added = [];
        const modified = [];
        const removed = [];
        let plaidAccounts = [];
        let cursor = connection.syncCursor ?? undefined;
        try {
            for (let more = true; more;) {
                const page = await this.ask(() => this.plaid.transactionsSync({
                    access_token: connection.accessToken,
                    cursor,
                    count: 500,
                }));
                added.push(...page.added);
                modified.push(...page.modified);
                removed.push(...page.removed.map((r) => r.transaction_id));
                plaidAccounts = page.accounts ?? plaidAccounts;
                cursor = page.next_cursor;
                more = page.has_more;
            }
        }
        catch (error) {
            const plaidCode = error?.payload?.plaidCode ?? null;
            await knex(CONNECTIONS)
                .where({ id: connectionId })
                .update({
                errorCode: plaidCode ?? 'SYNC_FAILED',
                ...(plaidCode === 'ITEM_LOGIN_REQUIRED'
                    ? { needsRepairAt: knex.fn.now() }
                    : {}),
                updatedAt: knex.fn.now(),
            });
            throw error;
        }
        const counts = { added: 0, changed: 0, removed: 0 };
        await this.uow.withTransaction(async (trx) => {
            counts.added = 0;
            counts.changed = 0;
            counts.removed = 0;
            const rows = await trx(ACCOUNTS).where({ connectionId });
            const byPlaidId = new Map(rows.map((row) => [String(row.plaidAccountId), row]));
            const fields = (t) => ({
                postedOn: String(t.date),
                amount: money(-Number(t.amount)),
                description: t.name ? String(t.name).slice(0, 1000) : null,
                counterparty: t.merchant_name
                    ? String(t.merchant_name).slice(0, 255)
                    : null,
            });
            for (const t of [...added, ...modified]) {
                if (t.pending)
                    continue;
                const account = byPlaidId.get(String(t.account_id));
                if (!account)
                    continue;
                const existing = await trx(LINES)
                    .where({ plaidTransactionId: t.transaction_id })
                    .first();
                if (existing) {
                    if (existing.status !== 'uncategorized')
                        continue;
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
                }
                catch (error) {
                    if (!(0, dbErrors_1.isDuplicateKey)(error))
                        throw error;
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
    async syncAll(options = {}) {
        const total = { added: 0, changed: 0, removed: 0 };
        const knex = this.tenantKnex();
        const connections = await knex(CONNECTIONS).whereNull('removedAt');
        if (connections.length === 0)
            return total;
        const withLines = new Set((await knex(LINES)
            .join(ACCOUNTS, `${ACCOUNTS}.id`, `${LINES}.bank_account_id`)
            .whereNotNull(`${ACCOUNTS}.connection_id`)
            .distinct(`${ACCOUNTS}.connection_id as connectionId`)).map((row) => Number(row.connectionId)));
        for (const connection of connections) {
            const id = Number(connection.id);
            const last = connection.lastSyncedAt
                ? new Date(connection.lastSyncedAt).getTime()
                : 0;
            const fresh = Date.now() - last < bank_constants_1.BANK_SYNC_STALE_MS;
            if (connection.needsRepairAt)
                continue;
            if (options.staleOnly && fresh && withLines.has(id))
                continue;
            try {
                const counts = await this.sync(id);
                total.added += counts.added;
                total.changed += counts.changed;
                total.removed += counts.removed;
            }
            catch (error) {
                this.logger.warn(`The read of bank connection ${id} failed: ${error?.message}`);
            }
        }
        return total;
    }
    async unlink(itemId) {
        const connection = await this.connectionByItem(itemId);
        await this.ask(() => this.plaid.itemRemove({ access_token: connection.accessToken })).catch((error) => {
            if (error?.payload?.plaidCode !== 'ITEM_NOT_FOUND')
                throw error;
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
    async connectionByItem(itemId) {
        const connection = await this.tenantKnex()(CONNECTIONS)
            .where({ plaidItemId: itemId })
            .whereNull('removedAt')
            .first();
        if (!connection) {
            throw new ServiceError_1.ServiceError(bank_constants_1.BANK_ERRORS.BANK_CONNECTION_NOT_FOUND, 'The bank connection was not found.', { itemId }, common_1.HttpStatus.NOT_FOUND);
        }
        return connection;
    }
    async list() {
        const rows = await this.tenantKnex()(ACCOUNTS).orderBy('id').select('id');
        return this.views(rows.map((row) => Number(row.id)));
    }
    async get(bankAccountId) {
        const [view] = Number.isInteger(bankAccountId)
            ? await this.views([bankAccountId])
            : [];
        if (!view) {
            throw new ServiceError_1.ServiceError(bank_constants_1.BANK_ERRORS.BANK_ACCOUNT_NOT_FOUND, 'The bank account was not found.', { bankAccountId }, common_1.HttpStatus.NOT_FOUND);
        }
        return view;
    }
    confirm(bankAccountId) {
        return this.mark(bankAccountId, (now) => ({
            confirmedAt: now,
            excludedAt: null,
        }));
    }
    exclude(bankAccountId) {
        return this.mark(bankAccountId, (now) => ({
            excludedAt: now,
            confirmedAt: null,
        }));
    }
    archive(bankAccountId) {
        return this.mark(bankAccountId, (now) => ({ archivedAt: now }));
    }
    async mark(bankAccountId, changes) {
        await this.get(bankAccountId);
        await this.uow.withTransaction((trx) => trx(ACCOUNTS)
            .where({ id: bankAccountId })
            .update({ ...changes(trx.fn.now()), updatedAt: trx.fn.now() }));
        return this.get(bankAccountId);
    }
    async views(bankAccountIds) {
        if (bankAccountIds.length === 0)
            return [];
        const knex = this.tenantKnex();
        const rows = await knex(ACCOUNTS).whereIn('id', bankAccountIds);
        const accountIds = rows.map((row) => Number(row.accountId));
        const connectionIds = [
            ...new Set(rows
                .map((row) => row.connectionId)
                .filter((id) => id !== null && id !== undefined)
                .map(Number)),
        ];
        const [briefs, sums, connections] = await Promise.all([
            this.accounts.briefs(accountIds),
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
        const balanceOf = new Map(sums.map((row) => [
            Number(row.accountId),
            (0, money_1.toCents)(String(row.debit ?? 0)) - (0, money_1.toCents)(String(row.credit ?? 0)),
        ]));
        const connectionOf = new Map(connections.map((row) => [Number(row.id), row]));
        const rowById = new Map(rows.map((row) => [Number(row.id), row]));
        return bankAccountIds
            .filter((id) => rowById.has(id))
            .map((id) => {
            const row = rowById.get(id);
            const connection = row.connectionId !== null && row.connectionId !== undefined
                ? connectionOf.get(Number(row.connectionId))
                : null;
            return {
                id,
                source: connection ? 'plaid' : 'manual',
                name: row.name,
                mask: row.mask ?? null,
                institutionName: row.institutionName ?? null,
                accountType: row.accountType,
                account: briefs.get(Number(row.accountId)) ?? null,
                ledgerBalance: (0, money_1.fromCents)(balanceOf.get(Number(row.accountId)) ?? 0n),
                bankBalance: row.bankBalance !== null && row.bankBalance !== undefined
                    ? (0, money_1.fromCents)((0, money_1.toCents)(String(row.bankBalance)))
                    : null,
                bankBalanceAt: (0, TradePaymentViews_service_1.toIso)(row.bankBalanceAt),
                confirmedAt: (0, TradePaymentViews_service_1.toIso)(row.confirmedAt),
                excludedAt: (0, TradePaymentViews_service_1.toIso)(row.excludedAt),
                archivedAt: (0, TradePaymentViews_service_1.toIso)(row.archivedAt),
                connection: connection
                    ? {
                        itemId: connection.plaidItemId,
                        lastSyncedAt: (0, TradePaymentViews_service_1.toIso)(connection.lastSyncedAt),
                        needsRepairAt: (0, TradePaymentViews_service_1.toIso)(connection.needsRepairAt),
                        errorCode: connection.errorCode ?? null,
                    }
                    : null,
                createdAt: (0, TradePaymentViews_service_1.toIso)(row.createdAt),
            };
        });
    }
};
exports.LedgerBankAccountsService = LedgerBankAccountsService;
LedgerBankAccountsService.syncing = new Map();
exports.LedgerBankAccountsService = LedgerBankAccountsService = LedgerBankAccountsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __param(1, (0, common_1.Inject)(Plaid_module_1.PLAID_CLIENT)),
    __metadata("design:paramtypes", [Function, plaid_1.PlaidApi,
        config_1.ConfigService,
        nestjs_cls_1.ClsService,
        ExtUnitOfWork_service_1.ExtUnitOfWork,
        LedgerAccounts_service_1.LedgerAccountsService])
], LedgerBankAccountsService);
//# sourceMappingURL=LedgerBankAccounts.service.js.map