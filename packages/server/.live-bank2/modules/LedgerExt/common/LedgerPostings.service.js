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
exports.LedgerPostingsService = exports.POSTING_ERRORS = exports.POSTING_MAX_CENTS = void 0;
const common_1 = require("@nestjs/common");
const TenancyDB_constants_1 = require("../../Tenancy/TenancyDB/TenancyDB.constants");
const AccountType_utils_1 = require("../../Accounts/utils/AccountType.utils");
const Ledger_1 = require("../../Ledger/Ledger");
const LedgerStorage_service_1 = require("../../Ledger/LedgerStorage.service");
const ExtServiceLocator_service_1 = require("./ExtServiceLocator.service");
const chunks_1 = require("./chunks");
const dbErrors_1 = require("./dbErrors");
const ServiceError_1 = require("../../Items/ServiceError");
const money_1 = require("./money");
const LedgerRows_service_1 = require("./LedgerRows.service");
exports.POSTING_MAX_CENTS = 999999999999n;
exports.POSTING_ERRORS = {
    AMOUNT_TOO_LARGE: 'AMOUNT_TOO_LARGE',
};
let LedgerPostingsService = class LedgerPostingsService {
    constructor(tenantKnex, locator, ledgerRows) {
        this.tenantKnex = tenantKnex;
        this.locator = locator;
        this.ledgerRows = ledgerRows;
    }
    async replace(context, postings, trx) {
        await this.remove(context.referenceType, context.referenceId, trx);
        const live = postings.filter((posting) => posting.cents !== 0n);
        if (live.length === 0)
            return;
        const tooLarge = live.find((posting) => posting.cents > exports.POSTING_MAX_CENTS || posting.cents < -exports.POSTING_MAX_CENTS);
        if (tooLarge) {
            throw new ServiceError_1.ServiceError(exports.POSTING_ERRORS.AMOUNT_TOO_LARGE, `An amount is larger than the ledger holds, which is ${(0, money_1.fromCents)(exports.POSTING_MAX_CENTS)}.`, { max: (0, money_1.fromCents)(exports.POSTING_MAX_CENTS) });
        }
        const accountIds = [...new Set(live.map((posting) => posting.accountId))];
        const accounts = await trx('accounts')
            .whereIn('id', accountIds)
            .select('id', 'accountType');
        const normalOf = new Map(accounts.map((account) => [
            Number(account.id),
            AccountType_utils_1.AccountTypesUtils.getType(account.accountType, 'normal'),
        ]));
        const ledger = new Ledger_1.Ledger(live.map((posting, i) => ({
            debit: posting.cents > 0n ? (0, money_1.centsToNumber)(posting.cents) : 0,
            credit: posting.cents < 0n ? (0, money_1.centsToNumber)(-posting.cents) : 0,
            currencyCode: context.currencyCode,
            exchangeRate: 1,
            accountId: posting.accountId,
            accountNormal: normalOf.get(posting.accountId),
            contactId: posting.contactId ?? undefined,
            date: posting.postedOn,
            transactionType: context.referenceType,
            transactionId: context.referenceId,
            transactionNumber: context.number ?? undefined,
            referenceNumber: context.reference ?? undefined,
            index: i + 1,
            indexGroup: posting.lineIndex ?? undefined,
            note: posting.note ?? undefined,
            trackingCategories: posting.tracking?.length
                ? posting.tracking
                : undefined,
            basis: posting.basis,
        })));
        const storage = await this.locator.resolve(LedgerStorage_service_1.LedgerStorageService);
        try {
            await storage.commit(ledger, trx);
        }
        catch (error) {
            if (!(0, dbErrors_1.isOutOfRange)(error))
                throw error;
            throw new ServiceError_1.ServiceError(exports.POSTING_ERRORS.AMOUNT_TOO_LARGE, `A balance would grow larger than the ledger holds, which is ${(0, money_1.fromCents)(exports.POSTING_MAX_CENTS)}.`, { max: (0, money_1.fromCents)(exports.POSTING_MAX_CENTS) });
        }
        await this.ledgerRows.rememberPosted(accountIds, trx);
    }
    async remove(referenceType, referenceId, trx) {
        const rows = await trx('accounts_transactions')
            .where({ referenceType, referenceId })
            .select('id');
        if (rows.length === 0)
            return;
        const rowIds = rows.map((row) => Number(row.id));
        const storage = await this.locator.resolve(LedgerStorage_service_1.LedgerStorageService);
        await storage.deleteByReference(referenceId, referenceType, trx);
        await (0, chunks_1.inChunks)(rowIds, (run) => trx('account_transaction_tracking_categories')
            .whereIn('accountTransactionId', run)
            .delete()
            .then(() => []));
    }
};
exports.LedgerPostingsService = LedgerPostingsService;
exports.LedgerPostingsService = LedgerPostingsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [Function, ExtServiceLocator_service_1.ExtServiceLocator,
        LedgerRows_service_1.LedgerRowsService])
], LedgerPostingsService);
//# sourceMappingURL=LedgerPostings.service.js.map