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
exports.WriteTaxTransactionsItemEntries = void 0;
const lodash_1 = require("lodash");
const TaxRate_model_1 = require("./models/TaxRate.model");
const common_1 = require("@nestjs/common");
const TaxRateTransaction_model_1 = require("./models/TaxRateTransaction.model");
const FeaturesManager_1 = require("../Features/FeaturesManager");
const Features_1 = require("../../common/types/Features");
let WriteTaxTransactionsItemEntries = class WriteTaxTransactionsItemEntries {
    constructor(taxRateTransactionModel, taxRateModel, featuresManager) {
        this.taxRateTransactionModel = taxRateTransactionModel;
        this.taxRateModel = taxRateModel;
        this.featuresManager = featuresManager;
        this.aggregateItemEntriesByTaxCode = (itemEntries) => {
            return (0, lodash_1.chain)(itemEntries.filter((item) => item.taxRateId))
                .groupBy((item) => item.taxRateId)
                .values()
                .map((group) => ({ ...group[0], amount: (0, lodash_1.sumBy)(group, 'amount') }))
                .value();
        };
    }
    async writeTaxTransactionsFromItemEntries(itemEntries, trx) {
        const isSalesTaxEnabled = await this.featuresManager.accessible(Features_1.Features.SALES_TAX);
        if (!isSalesTaxEnabled)
            return;
        const aggregatedEntries = this.aggregateItemEntriesByTaxCode(itemEntries);
        const entriesTaxRateIds = aggregatedEntries.map((entry) => entry.taxRateId);
        const taxRates = await this.taxRateModel()
            .query(trx)
            .whereIn('id', entriesTaxRateIds);
        const taxRatesById = (0, lodash_1.keyBy)(taxRates, 'id');
        const taxTransactions = aggregatedEntries.map((entry) => ({
            taxRateId: entry.taxRateId,
            referenceType: entry.referenceType,
            referenceId: entry.referenceId,
            rate: entry.taxRate || taxRatesById[entry.taxRateId]?.rate,
        }));
        await this.taxRateTransactionModel()
            .query(trx)
            .upsertGraph(taxTransactions);
    }
    async rewriteTaxRateTransactionsFromItemEntries(itemEntries, referenceType, referenceId, trx) {
        await Promise.all([
            this.removeTaxTransactionsFromItemEntries(referenceId, referenceType, trx),
            this.writeTaxTransactionsFromItemEntries(itemEntries, trx),
        ]);
    }
    async removeTaxTransactionsFromItemEntries(referenceId, referenceType, trx) {
        const isSalesTaxEnabled = await this.featuresManager.accessible(Features_1.Features.SALES_TAX);
        if (!isSalesTaxEnabled)
            return;
        await this.taxRateTransactionModel()
            .query(trx)
            .where({ referenceType, referenceId })
            .delete();
    }
};
exports.WriteTaxTransactionsItemEntries = WriteTaxTransactionsItemEntries;
exports.WriteTaxTransactionsItemEntries = WriteTaxTransactionsItemEntries = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TaxRateTransaction_model_1.TaxRateTransaction.name)),
    __param(1, (0, common_1.Inject)(TaxRate_model_1.TaxRateModel.name)),
    __metadata("design:paramtypes", [Function, Function, FeaturesManager_1.FeaturesManager])
], WriteTaxTransactionsItemEntries);
//# sourceMappingURL=WriteTaxTransactionsItemEntries.js.map