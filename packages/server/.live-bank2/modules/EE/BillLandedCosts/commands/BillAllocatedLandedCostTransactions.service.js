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
exports.BillAllocatedLandedCostTransactions = void 0;
const common_1 = require("@nestjs/common");
const nestjs_i18n_1 = require("nestjs-i18n");
const lodash_1 = require("lodash");
const R = require("ramda");
const Bill_1 = require("../../../Bills/models/Bill");
const BillLandedCost_1 = require("../models/BillLandedCost");
const format_number_1 = require("../../../../utils/format-number");
let BillAllocatedLandedCostTransactions = class BillAllocatedLandedCostTransactions {
    constructor(i18nService, billModel, billLandedCostModel) {
        this.i18nService = i18nService;
        this.billModel = billModel;
        this.billLandedCostModel = billLandedCostModel;
        this.getBillLandedCostTransactions = async (billId) => {
            const _bill = await this.billModel()
                .query()
                .findById(billId)
                .throwIfNotFound();
            const landedCostTransactions = await this.billLandedCostModel()
                .query()
                .where('bill_id', billId)
                .withGraphFetched('allocateEntries')
                .withGraphFetched('allocatedFromBillEntry.item')
                .withGraphFetched('allocatedFromExpenseEntry.expenseAccount')
                .withGraphFetched('bill');
            const transactionsJson = landedCostTransactions.map((a) => a.toJSON());
            return this.transformBillLandedCostTransactions(transactionsJson);
        };
        this.transformBillLandedCostTransactions = (landedCostTransactions) => {
            return landedCostTransactions.map(this.transformBillLandedCostTransaction);
        };
        this.transformBillLandedCostTransaction = (transaction) => {
            const name = this.condBillLandedTransactionName(transaction.fromTransactionType, transaction);
            const description = this.condBillLandedTransactionDescription(transaction.fromTransactionType, transaction);
            const allocationMethodFormattedKey = transaction.allocationMethodFormatted;
            const allocationMethodFormatted = allocationMethodFormattedKey
                ? this.i18nService.t(allocationMethodFormattedKey, {
                    defaultValue: allocationMethodFormattedKey,
                })
                : '';
            return {
                formattedAmount: (0, format_number_1.formatNumber)(transaction.amount, {
                    currencyCode: transaction.currencyCode,
                }),
                ...(0, lodash_1.omit)(transaction, [
                    'allocatedFromBillEntry',
                    'allocatedFromExpenseEntry',
                    'allocationMethodFormatted',
                ]),
                name,
                description,
                formattedLocalAmount: (0, format_number_1.formatNumber)(transaction.localAmount, {
                    currencyCode: 'USD',
                }),
                allocationMethodFormatted,
            };
        };
        this.condBillLandedTransactionName = (transactionType, transaction) => {
            return R.cond([
                [
                    R.always(R.equals(transactionType, 'Bill')),
                    this.getLandedBillTransactionName,
                ],
                [
                    R.always(R.equals(transactionType, 'Expense')),
                    this.getLandedExpenseTransactionName,
                ],
            ])(transaction);
        };
        this.getLandedBillTransactionName = (transaction) => {
            return transaction.allocatedFromBillEntry.item.name;
        };
        this.getLandedExpenseTransactionName = (transaction) => {
            return transaction.allocatedFromExpenseEntry.expenseAccount.name;
        };
        this.getLandedBillTransactionDescription = (transaction) => {
            return transaction.allocatedFromBillEntry.description;
        };
        this.getLandedExpenseTransactionDescription = (transaction) => {
            return transaction.allocatedFromExpenseEntry.description;
        };
        this.condBillLandedTransactionDescription = (tranasctionType, transaction) => {
            return R.cond([
                [
                    R.always(R.equals(tranasctionType, 'Bill')),
                    this.getLandedBillTransactionDescription,
                ],
                [
                    R.always(R.equals(tranasctionType, 'Expense')),
                    this.getLandedExpenseTransactionDescription,
                ],
            ])(transaction);
        };
    }
};
exports.BillAllocatedLandedCostTransactions = BillAllocatedLandedCostTransactions;
exports.BillAllocatedLandedCostTransactions = BillAllocatedLandedCostTransactions = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(Bill_1.Bill.name)),
    __param(2, (0, common_1.Inject)(BillLandedCost_1.BillLandedCost.name)),
    __metadata("design:paramtypes", [nestjs_i18n_1.I18nService, Function, Function])
], BillAllocatedLandedCostTransactions);
//# sourceMappingURL=BillAllocatedLandedCostTransactions.service.js.map