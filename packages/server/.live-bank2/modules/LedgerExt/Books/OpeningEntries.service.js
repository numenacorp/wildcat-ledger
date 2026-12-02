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
exports.OpeningEntriesService = void 0;
const common_1 = require("@nestjs/common");
const nestjs_cls_1 = require("nestjs-cls");
const ServiceError_1 = require("../../Items/ServiceError");
const TenancyDB_constants_1 = require("../../Tenancy/TenancyDB/TenancyDB.constants");
const ExtSettings_service_1 = require("../common/ExtSettings.service");
const LedgerPostings_service_1 = require("../common/LedgerPostings.service");
const money_1 = require("../common/money");
const markedAccounts_1 = require("../Accounts/markedAccounts");
const ExtAccountTree_service_1 = require("../Accounts/ExtAccountTree.service");
const LedgerWorkspaces_service_1 = require("../Workspaces/LedgerWorkspaces.service");
const timestamps_1 = require("../common/timestamps");
const chart_1 = require("../Accounts/chart");
const LedgerAccounts_service_1 = require("../Accounts/LedgerAccounts.service");
const books_constants_1 = require("./books.constants");
const TABLE = 'ext_opening_balances';
let OpeningEntriesService = class OpeningEntriesService {
    constructor(tenantKnex, cls, settings, postings, tree, workspaces, accounts) {
        this.tenantKnex = tenantKnex;
        this.cls = cls;
        this.settings = settings;
        this.postings = postings;
        this.tree = tree;
        this.workspaces = workspaces;
        this.accounts = accounts;
    }
    async prepareFunding(funding) {
        if (!funding)
            return null;
        const postedOn = (0, timestamps_1.toPlainDate)(funding.postedOn);
        const cents = (0, money_1.toCents)(funding.amount);
        const accountNamed = funding.accountId !== null && funding.accountId !== undefined;
        if (funding.from === 'account') {
            if (!accountNamed) {
                throw new ServiceError_1.ServiceError(books_constants_1.BOOKS_ERRORS.FUNDING_ACCOUNT_REQUIRED, 'Funding from an account names the account by account_id.');
            }
            await this.accounts.assertPostable([funding.accountId]);
            const account = await this.tenantKnex()('accounts')
                .where({ id: funding.accountId })
                .first();
            const rootType = (0, chart_1.rootTypeOf)(account.accountType);
            if (!['asset', 'liability', 'equity'].includes(rootType) ||
                chart_1.SINGLE_ACCOUNT_TYPES.includes(account.accountType) ||
                account.slug === books_constants_1.OPENING_EQUITY_SLUG) {
                throw new ServiceError_1.ServiceError(books_constants_1.BOOKS_ERRORS.FUNDING_ACCOUNT_NOT_ALLOWED, 'The other side goes to a balance-sheet account other than the receivable, the payable and the opening balance equity account.', { accountId: funding.accountId });
            }
            return { cents, postedOn, againstAccountId: funding.accountId };
        }
        if (accountNamed) {
            throw new ServiceError_1.ServiceError(books_constants_1.BOOKS_ERRORS.FUNDING_ACCOUNT_REQUIRED, 'Funding from the opening names no account.');
        }
        const workspace = await this.workspaces.findByOrganization(this.cls.get('organizationId'));
        if (workspace?.booksStartOn && postedOn > workspace.booksStartOn) {
            throw new ServiceError_1.ServiceError(books_constants_1.BOOKS_ERRORS.OPENING_AFTER_BOOKS_START, 'Only what was held when the books began is recorded against opening balance equity. This is dated after the books start: name the account it was paid from or received into.', { postedOn, booksStartOn: workspace.booksStartOn });
        }
        return { cents, postedOn, againstAccountId: null };
    }
    fundingView(row, sign) {
        if (!row)
            return null;
        const cents = (0, money_1.toCents)(row.amount);
        return {
            amount: (0, money_1.fromCents)(sign === 1 ? cents : -cents),
            postedOn: row.postedOn,
            from: row.againstAccountId === null ? 'opening' : 'account',
            accountId: row.againstAccountId,
        };
    }
    async context(referenceType, referenceId) {
        const workspace = await this.workspaces.findByOrganization(this.cls.get('organizationId'));
        return {
            referenceType,
            referenceId,
            currencyCode: workspace?.baseCurrency,
        };
    }
    async equityAccountId(trx) {
        const account = await (trx ?? this.tenantKnex())('accounts')
            .where({ slug: books_constants_1.OPENING_EQUITY_SLUG })
            .first();
        const node = account ? await this.tree.get(Number(account.id), trx) : null;
        if (!node) {
            throw new ServiceError_1.ServiceError(markedAccounts_1.MARKED_ACCOUNT_ERRORS.ACCOUNT_NOT_MARKED, `The chart marks no account as "${books_constants_1.OPENING_EQUITY_SLUG}", which this write posts to.`, { slug: books_constants_1.OPENING_EQUITY_SLUG });
        }
        return Number(account.id);
    }
    async post(entry, trx, shared) {
        const againstAccountId = entry.againstAccountId ?? null;
        const equityAccountId = againstAccountId ??
            shared?.equityAccountId ??
            (await this.equityAccountId(trx));
        const [id] = await trx(TABLE).insert({
            source: entry.source,
            sourceId: entry.sourceId,
            accountId: entry.accountId,
            amount: (0, money_1.fromCents)(entry.cents),
            postedOn: entry.postedOn,
            againstAccountId,
            createdAt: trx.fn.now(),
            updatedAt: trx.fn.now(),
        });
        const postings = [
            {
                accountId: entry.accountId,
                cents: entry.cents,
                postedOn: entry.postedOn,
                basis: null,
            },
            {
                accountId: equityAccountId,
                cents: -entry.cents,
                postedOn: entry.postedOn,
                basis: null,
            },
        ];
        await this.postings.replace(await this.context(againstAccountId === null ? books_constants_1.OPENING_REFERENCE : books_constants_1.FUNDING_REFERENCE, id), postings, trx);
        return id;
    }
    async list(source, sourceIds, trx) {
        const query = (trx ?? this.tenantKnex())(TABLE)
            .where({ source })
            .orderBy('id');
        if (sourceIds)
            query.whereIn('sourceId', sourceIds);
        return (await query).map((row) => ({
            id: Number(row.id),
            source: row.source,
            sourceId: row.sourceId === null ? null : Number(row.sourceId),
            accountId: Number(row.accountId),
            amount: (0, money_1.fromCents)((0, money_1.toCents)(String(row.amount))),
            postedOn: row.postedOn,
            againstAccountId: row.againstAccountId === null || row.againstAccountId === undefined
                ? null
                : Number(row.againstAccountId),
        }));
    }
    async removeAll(source, trx) {
        const rows = await this.list(source, undefined, trx);
        for (const row of rows) {
            await this.postings.remove(row.againstAccountId === null ? books_constants_1.OPENING_REFERENCE : books_constants_1.FUNDING_REFERENCE, row.id, trx);
        }
        await trx(TABLE).where({ source }).delete();
    }
};
exports.OpeningEntriesService = OpeningEntriesService;
exports.OpeningEntriesService = OpeningEntriesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [Function, nestjs_cls_1.ClsService,
        ExtSettings_service_1.ExtSettingsService,
        LedgerPostings_service_1.LedgerPostingsService,
        ExtAccountTree_service_1.ExtAccountTreeService,
        LedgerWorkspaces_service_1.LedgerWorkspacesService,
        LedgerAccounts_service_1.LedgerAccountsService])
], OpeningEntriesService);
//# sourceMappingURL=OpeningEntries.service.js.map