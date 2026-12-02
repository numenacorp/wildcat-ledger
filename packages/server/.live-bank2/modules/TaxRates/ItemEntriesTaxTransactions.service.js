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
exports.ItemEntriesTaxTransactions = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const ItemEntry_1 = require("../TransactionItemEntry/models/ItemEntry");
const TaxRate_model_1 = require("./models/TaxRate.model");
const FeaturesManager_1 = require("../Features/FeaturesManager");
const Features_1 = require("../../common/types/Features");
let ItemEntriesTaxTransactions = class ItemEntriesTaxTransactions {
    constructor(itemEntryModel, taxRateModel, featuresManager) {
        this.itemEntryModel = itemEntryModel;
        this.taxRateModel = taxRateModel;
        this.featuresManager = featuresManager;
        this.assocTaxAmountWithheldFromEntries = (model) => {
            const entries = model.entries.map((entry) => this.itemEntryModel().fromJson(entry));
            const taxAmountWithheld = (0, lodash_1.sumBy)(entries, 'taxAmount');
            if (taxAmountWithheld) {
                model.taxAmountWithheld = taxAmountWithheld;
            }
            return model;
        };
        this.assocTaxRateIdFromCodeToEntries = async (entries) => {
            const isSalesTaxEnabled = await this.featuresManager.accessible(Features_1.Features.SALES_TAX);
            if (!isSalesTaxEnabled)
                return entries;
            const entriesWithCode = entries.filter((entry) => entry.taxCode);
            const taxCodes = entriesWithCode.map((entry) => entry.taxCode);
            const foundTaxCodes = await this.taxRateModel()
                .query()
                .whereIn('code', taxCodes);
            const taxCodesMap = (0, lodash_1.keyBy)(foundTaxCodes, 'code');
            return entries.map((entry) => {
                if (entry.taxCode) {
                    entry.taxRateId = taxCodesMap[entry.taxCode]?.id;
                }
                return entry;
            });
        };
        this.assocTaxRateFromTaxIdToEntries = async (entries) => {
            const isSalesTaxEnabled = await this.featuresManager.accessible(Features_1.Features.SALES_TAX);
            if (!isSalesTaxEnabled)
                return entries;
            const entriesWithId = entries.filter((e) => e.taxRateId);
            const taxRateIds = entriesWithId.map((e) => e.taxRateId);
            const foundTaxes = await this.taxRateModel()
                .query()
                .whereIn('id', taxRateIds);
            const taxRatesMap = (0, lodash_1.keyBy)(foundTaxes, 'id');
            return entries.map((entry) => {
                if (entry.taxRateId) {
                    entry.taxRate = taxRatesMap[entry.taxRateId]?.rate;
                }
                return entry;
            });
        };
    }
};
exports.ItemEntriesTaxTransactions = ItemEntriesTaxTransactions;
exports.ItemEntriesTaxTransactions = ItemEntriesTaxTransactions = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(ItemEntry_1.ItemEntry.name)),
    __param(1, (0, common_1.Inject)(TaxRate_model_1.TaxRateModel.name)),
    __metadata("design:paramtypes", [Function, Function, FeaturesManager_1.FeaturesManager])
], ItemEntriesTaxTransactions);
//# sourceMappingURL=ItemEntriesTaxTransactions.service.js.map