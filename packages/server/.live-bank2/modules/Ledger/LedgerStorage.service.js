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
exports.LedgerStorageService = void 0;
const common_1 = require("@nestjs/common");
const LedgerContactStorage_service_1 = require("./LedgerContactStorage.service");
const LedgetAccountStorage_service_1 = require("./LedgetAccountStorage.service");
const LedgerEntriesStorage_service_1 = require("./LedgerEntriesStorage.service");
const AccountTransaction_model_1 = require("../Accounts/models/AccountTransaction.model");
const Ledger_1 = require("./Ledger");
const LedgerClickHouseSink_service_1 = require("../Analytics/services/LedgerClickHouseSink.service");
let LedgerStorageService = class LedgerStorageService {
    constructor(ledgerContactsBalance, ledgerAccountsBalance, ledgerEntriesService, accountTransactionModel, ledgerClickHouseSink) {
        this.ledgerContactsBalance = ledgerContactsBalance;
        this.ledgerAccountsBalance = ledgerAccountsBalance;
        this.ledgerEntriesService = ledgerEntriesService;
        this.accountTransactionModel = accountTransactionModel;
        this.ledgerClickHouseSink = ledgerClickHouseSink;
        this.commit = async (ledger, trx) => {
            const tasks = [
                this.ledgerEntriesService.saveEntries(ledger, trx),
                this.ledgerAccountsBalance.saveAccountsBalance(ledger, trx),
                this.ledgerContactsBalance.saveContactsBalance(ledger, trx),
            ];
            await Promise.all(tasks);
            this.ledgerClickHouseSink.onLedgerCommitted(ledger);
        };
        this.delete = async (ledger, trx) => {
            const deletedEntryIds = ledger
                .getEntries()
                .filter((entry) => Boolean(entry.entryId))
                .map((entry) => entry.entryId);
            const deletedRows = deletedEntryIds.length > 0
                ? await this.accountTransactionModel()
                    .query(trx)
                    .whereIn('id', deletedEntryIds)
                    .select('accountId', 'credit', 'debit', 'basis')
                : [];
            const tasks = [
                this.ledgerEntriesService.deleteEntries(ledger, trx),
                this.ledgerAccountsBalance.saveAccountsBalance(ledger, trx),
                this.ledgerContactsBalance.saveContactsBalance(ledger, trx),
            ];
            await Promise.all(tasks);
            this.ledgerClickHouseSink.onLedgerDeleted(deletedRows);
        };
        this.deleteByReference = async (referenceId, referenceType, trx) => {
            const transactions = await this.accountTransactionModel()
                .query(trx)
                .modify('filterByReference', referenceId, referenceType)
                .withGraphFetched('account');
            const reversedLedger = Ledger_1.Ledger.fromTransactions(transactions).reverse();
            await this.delete(reversedLedger, trx);
        };
    }
};
exports.LedgerStorageService = LedgerStorageService;
exports.LedgerStorageService = LedgerStorageService = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(AccountTransaction_model_1.AccountTransaction.name)),
    __metadata("design:paramtypes", [LedgerContactStorage_service_1.LedgerContactsBalanceStorage,
        LedgetAccountStorage_service_1.LedegrAccountsStorage,
        LedgerEntriesStorage_service_1.LedgerEntriesStorageService, Function, LedgerClickHouseSink_service_1.LedgerClickHouseSink])
], LedgerStorageService);
//# sourceMappingURL=LedgerStorage.service.js.map