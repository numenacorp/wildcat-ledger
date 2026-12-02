"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PurchasesByItems = void 0;
const lodash_1 = require("lodash");
const function_1 = require("fp-ts/function");
const fp_1 = require("../../../../common/fp");
const all_conditions_passed_1 = require("../../../../utils/all-conditions-passed");
const FinancialSheet_1 = require("../../common/FinancialSheet");
const transform_to_key_1 = require("../../../../utils/transform-to-key");
const Report_types_1 = require("../../types/Report.types");
class PurchasesByItems extends FinancialSheet_1.FinancialSheet {
    constructor(query, items, itemsTransactions, meta) {
        super();
        this.filterPurchaseOnlyActive = (node) => {
            return node.quantityPurchased !== 0 && node.purchaseCost !== 0;
        };
        this.filterPurchaseNoneTransaction = (node) => {
            const anyTransaction = this.itemsTransactions.get(node.id);
            return !(0, lodash_1.isEmpty)(anyTransaction);
        };
        this.purchaseByItemFilter = (node) => {
            const { noneTransactions, onlyActive } = this.query;
            const conditions = [
                [noneTransactions, this.filterPurchaseNoneTransaction],
                [onlyActive, this.filterPurchaseOnlyActive],
            ];
            return (0, all_conditions_passed_1.allPassedConditionsPass)(conditions)(node);
        };
        this.itemSectionMapper = (item) => {
            const meta = this.getItemTransaction(item.id);
            return {
                id: item.id,
                name: item.name,
                code: item.code,
                quantityPurchased: meta.quantity,
                purchaseCost: meta.cost,
                averageCostPrice: meta.average,
                quantityPurchasedFormatted: this.formatNumber(meta.quantity, {
                    money: false,
                }),
                purchaseCostFormatted: this.formatNumber(meta.cost),
                averageCostPriceFormatted: this.formatNumber(meta.average),
                currencyCode: this.baseCurrency,
            };
        };
        this.isItemsPostFilter = () => {
            return (0, lodash_1.isEmpty)(this.query.itemsIds);
        };
        this.itemsFilter = (nodes) => {
            return nodes.filter(this.purchaseByItemFilter);
        };
        this.itemsMapper = (items) => {
            return items.map(this.itemSectionMapper);
        };
        this.itemsSection = () => {
            return (0, function_1.flow)(this.itemsMapper, (0, fp_1.when)(this.isItemsPostFilter, this.itemsFilter))(this.items);
        };
        this.baseCurrency = meta.baseCurrency;
        this.items = items;
        this.itemsTransactions = (0, transform_to_key_1.transformToMap)(itemsTransactions, 'itemId');
        this.query = query;
        this.numberFormat = this.query.numberFormat;
        this.dateFormat = meta.dateFormat || Report_types_1.DEFAULT_REPORT_META.dateFormat;
    }
    getItemTransaction(itemId) {
        const transaction = this.itemsTransactions.get(itemId);
        const quantity = (0, lodash_1.get)(transaction, 'quantity', 0);
        const cost = (0, lodash_1.get)(transaction, 'cost', 0);
        const average = cost / quantity;
        return { quantity, cost, average };
    }
    totalSection(items) {
        const quantityPurchased = (0, lodash_1.sumBy)(items, (item) => item.quantityPurchased);
        const purchaseCost = (0, lodash_1.sumBy)(items, (item) => item.purchaseCost);
        return {
            quantityPurchased,
            purchaseCost,
            quantityPurchasedFormatted: this.formatTotalNumber(quantityPurchased, {
                money: false,
            }),
            purchaseCostFormatted: this.formatTotalNumber(purchaseCost),
            currencyCode: this.baseCurrency,
        };
    }
    reportData() {
        const items = this.itemsSection();
        const total = this.totalSection(items);
        return { items, total };
    }
}
exports.PurchasesByItems = PurchasesByItems;
//# sourceMappingURL=PurchasesByItems.js.map