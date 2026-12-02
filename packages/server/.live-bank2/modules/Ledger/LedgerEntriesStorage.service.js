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
exports.LedgerEntriesStorageService = void 0;
const async = require("async");
const common_1 = require("@nestjs/common");
const utils_1 = require("./utils");
const AccountTransaction_model_1 = require("../Accounts/models/AccountTransaction.model");
const AccountTransactionTrackingCategory_1 = require("../TrackingCategories/models/AccountTransactionTrackingCategory");
const filterBlankEntry = (entry) => Boolean(entry.credit || entry.debit);
let LedgerEntriesStorageService = class LedgerEntriesStorageService {
    constructor(accountTransactionModel, accountTransactionTrackingCategoryModel) {
        this.accountTransactionModel = accountTransactionModel;
        this.accountTransactionTrackingCategoryModel = accountTransactionTrackingCategoryModel;
        this.saveEntries = async (ledger, trx) => {
            const saveEntryQueue = async.queue(this.saveEntryTask.bind(this), 10);
            const entries = ledger.filter(filterBlankEntry).getEntries();
            await Promise.all(entries.map((entry) => saveEntryQueue.pushAsync({ entry, trx })));
        };
        this.deleteEntries = async (ledger, trx) => {
            const entriesIds = ledger
                .getEntries()
                .filter((e) => e.entryId)
                .map((e) => e.entryId);
            await this.accountTransactionModel()
                .query(trx)
                .whereIn('id', entriesIds)
                .delete();
        };
        this.saveEntry = async (entry, trx) => {
            const transaction = (0, utils_1.transformLedgerEntryToTransaction)(entry);
            const insertedTransaction = await this.accountTransactionModel()
                .query(trx)
                .insertAndFetch(transaction);
            for (const { categoryId, optionId } of entry.trackingCategories ?? []) {
                await this.accountTransactionTrackingCategoryModel().query(trx).insert({
                    accountTransactionId: insertedTransaction.id,
                    categoryId,
                    optionId,
                });
            }
        };
        this.saveEntryTask = async (task) => {
            const { entry, trx } = task;
            await this.saveEntry(entry, trx);
        };
    }
};
exports.LedgerEntriesStorageService = LedgerEntriesStorageService;
exports.LedgerEntriesStorageService = LedgerEntriesStorageService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(AccountTransaction_model_1.AccountTransaction.name)),
    __param(1, (0, common_1.Inject)(AccountTransactionTrackingCategory_1.AccountTransactionTrackingCategory.name)),
    __metadata("design:paramtypes", [Function, Function])
], LedgerEntriesStorageService);
//# sourceMappingURL=LedgerEntriesStorage.service.js.map