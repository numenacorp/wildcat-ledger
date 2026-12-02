"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalesByItemsReport = void 0;
const lodash_1 = require("lodash");
const function_1 = require("fp-ts/function");
const FinancialSheet_1 = require("../../common/FinancialSheet");
const transform_to_key_1 = require("../../../../utils/transform-to-key");
const all_conditions_passed_1 = require("../../../../utils/all-conditions-passed");
const Report_types_1 = require("../../types/Report.types");
class SalesByItemsReport extends FinancialSheet_1.FinancialSheet {
    constructor(query, items, itemsTransactions, meta) {
        super();
        this.itemSectionMapper = (item) => {
            const meta = this.getItemTransaction(item.id);
            return {
                id: item.id,
                name: item.name,
                code: item.code,
                quantitySold: meta.quantity,
                soldCost: meta.cost,
                averageSellPrice: meta.average,
                quantitySoldFormatted: this.formatNumber(meta.quantity, {
                    money: false,
                }),
                soldCostFormatted: this.formatNumber(meta.cost),
                averageSellPriceFormatted: this.formatNumber(meta.average),
                currencyCode: this.baseCurrency,
            };
        };
        this.filterSaleNoneTransactions = (node) => {
            return this.itemsTransactions.get(node.id);
        };
        this.filterSaleOnlyActive = (node) => {
            return node.quantitySold !== 0 || node.soldCost !== 0;
        };
        this.itemSaleFilter = (saleItem) => {
            const { noneTransactions, onlyActive } = this.query;
            const conditions = [
                [noneTransactions, this.filterSaleNoneTransactions],
                [onlyActive, this.filterSaleOnlyActive],
            ];
            return (0, all_conditions_passed_1.allPassedConditionsPass)(conditions)(saleItem);
        };
        this.itemsMapper = (items) => {
            return items.map(this.itemSectionMapper);
        };
        this.itemsFilters = (nodes) => {
            return nodes.filter(this.itemSaleFilter);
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
    itemsSection() {
        return (0, function_1.flow)(this.itemsMapper, this.itemsFilters)(this.items);
    }
    totalSection(items) {
        const quantitySold = (0, lodash_1.sumBy)(items, (item) => item.quantitySold);
        const soldCost = (0, lodash_1.sumBy)(items, (item) => item.soldCost);
        return {
            quantitySold,
            soldCost,
            quantitySoldFormatted: this.formatTotalNumber(quantitySold, {
                money: false,
            }),
            soldCostFormatted: this.formatTotalNumber(soldCost),
            currencyCode: this.baseCurrency,
        };
    }
    reportData() {
        const items = this.itemsSection();
        const total = this.totalSection(items);
        return { items, total };
    }
}
exports.SalesByItemsReport = SalesByItemsReport;
//# sourceMappingURL=SalesByItems.js.map