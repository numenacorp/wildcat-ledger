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
Object.defineProperty(exports, "__esModule", { value: true });
exports.LandedCostTranasctions = void 0;
const common_1 = require("@nestjs/common");
const objection_1 = require("objection");
const fp_1 = require("lodash/fp");
const R = require("ramda");
const TransctionLandedCost_service_1 = require("./TransctionLandedCost.service");
const format_number_1 = require("../../../../utils/format-number");
let LandedCostTranasctions = class LandedCostTranasctions {
    constructor(transactionLandedCost) {
        this.transactionLandedCost = transactionLandedCost;
        this.getLandedCostTransactions = async (query) => {
            const { transactionType } = query;
            const Model = await this.transactionLandedCost.getModel(query.transactionType);
            const transactions = await Model()
                .query()
                .onBuild((q) => {
                q.where('allocated_cost_amount', '<', (0, objection_1.ref)('landed_cost_amount'));
                if (query.transactionType === 'Bill') {
                    q.withGraphFetched('entries.item');
                }
                else if (query.transactionType === 'Expense') {
                    q.withGraphFetched('categories.expenseAccount');
                }
            });
            const transformLandedCost = (0, fp_1.curry)(this.transactionLandedCost.transformToLandedCost)(transactionType);
            return this.transformLandedCostTransactions(transactions.map(transformLandedCost));
        };
        this.transformLandedCostTransactions = (transactions) => {
            return R.map(this.transformLandedCostTransaction)(transactions);
        };
        this.transformLandedCostTransaction = (transaction) => {
            const { currencyCode } = transaction;
            const formattedAmount = (0, format_number_1.formatNumber)(transaction.amount, { currencyCode });
            const formattedUnallocatedCostAmount = (0, format_number_1.formatNumber)(transaction.unallocatedCostAmount, { currencyCode });
            const formattedAllocatedCostAmount = (0, format_number_1.formatNumber)(transaction.allocatedCostAmount, { currencyCode });
            const transformLandedCostEntry = R.curry(this.transformLandedCostEntry)(transaction);
            const entries = R.map(transformLandedCostEntry)(transaction.entries ?? []);
            return {
                ...transaction,
                formattedAmount,
                formattedUnallocatedCostAmount,
                formattedAllocatedCostAmount,
                entries,
            };
        };
        this.transformLandedCostEntry = (transaction, entry) => {
            const { currencyCode } = transaction;
            const formattedAmount = (0, format_number_1.formatNumber)(entry.amount, { currencyCode });
            const formattedUnallocatedCostAmount = (0, format_number_1.formatNumber)(entry.unallocatedCostAmount, { currencyCode });
            const formattedAllocatedCostAmount = (0, format_number_1.formatNumber)(entry.allocatedCostAmount, { currencyCode });
            return {
                ...entry,
                formattedAmount,
                formattedUnallocatedCostAmount,
                formattedAllocatedCostAmount,
            };
        };
    }
};
exports.LandedCostTranasctions = LandedCostTranasctions;
exports.LandedCostTranasctions = LandedCostTranasctions = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [TransctionLandedCost_service_1.TransactionLandedCost])
], LandedCostTranasctions);
//# sourceMappingURL=LandedCostTransactions.service.js.map