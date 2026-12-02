"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InventoryValuationSheet = void 0;
const lodash_1 = require("lodash");
const function_1 = require("fp-ts/function");
const fp_1 = require("../../../../common/fp");
const FinancialSheet_1 = require("../../common/FinancialSheet");
const all_conditions_passed_1 = require("../../../../utils/all-conditions-passed");
const Report_types_1 = require("../../types/Report.types");
class InventoryValuationSheet extends FinancialSheet_1.FinancialSheet {
    constructor(query, repository, meta) {
        super();
        this.filterNoneTransactions = (valuationItem) => {
            const transactionIN = this.repository.INInventoryCostLots.get(valuationItem.id);
            const transactionOUT = this.repository.OUTInventoryCostLots.get(valuationItem.id);
            return !(0, lodash_1.isEmpty)(transactionOUT) || !(0, lodash_1.isEmpty)(transactionIN);
        };
        this.filterActiveOnly = (valuationItem) => {
            return (valuationItem.average !== 0 ||
                valuationItem.quantity !== 0 ||
                valuationItem.valuation !== 0);
        };
        this.filterNoneZero = (valuationItem) => {
            return valuationItem.valuation !== 0;
        };
        this.itemFilter = (valuationItem) => {
            const { noneTransactions, noneZero, onlyActive } = this.query;
            const condsPairFilters = [
                [noneTransactions, this.filterNoneTransactions],
                [noneZero, this.filterNoneZero],
                [onlyActive, this.filterActiveOnly],
            ];
            return (0, all_conditions_passed_1.allPassedConditionsPass)(condsPairFilters)(valuationItem);
        };
        this.itemsMapper = (_items) => {
            return this.repository.inventoryItems.map(this.itemMapper.bind(this));
        };
        this.itemsFilter = (nodes) => {
            return nodes.filter(this.itemFilter);
        };
        this.isItemsPostFilter = () => {
            return (!(0, lodash_1.isEmpty)(this.query.itemsIds) ||
                this.query.noneZero ||
                this.query.noneTransactions ||
                this.query.onlyActive);
        };
        this.query = query;
        this.repository = repository;
        this.baseCurrency = meta.baseCurrency;
        this.numberFormat = this.query.numberFormat;
        this.dateFormat = meta.dateFormat || Report_types_1.DEFAULT_REPORT_META.dateFormat;
    }
    getItemTransaction(transactionsMap, itemId) {
        const meta = transactionsMap.get(itemId);
        const cost = (0, lodash_1.get)(meta, 'cost', 0);
        const quantity = (0, lodash_1.get)(meta, 'quantity', 0);
        return { cost, quantity };
    }
    getItemINTransaction(itemId) {
        return this.getItemTransaction(this.repository.INInventoryCostLots, itemId);
    }
    getItemOUTTransaction(itemId) {
        return this.getItemTransaction(this.repository.OUTInventoryCostLots, itemId);
    }
    getItemValuation(itemId) {
        const { cost: INValuation } = this.getItemINTransaction(itemId);
        const { cost: OUTValuation } = this.getItemOUTTransaction(itemId);
        return Math.max(INValuation - OUTValuation, 0);
    }
    getItemQuantity(itemId) {
        const { quantity: INQuantity } = this.getItemINTransaction(itemId);
        const { quantity: OUTQuantity } = this.getItemOUTTransaction(itemId);
        return INQuantity - OUTQuantity;
    }
    calcAverage(valuation, quantity) {
        return quantity ? valuation / quantity : 0;
    }
    itemMapper(item) {
        const valuation = this.getItemValuation(item.id);
        const quantity = this.getItemQuantity(item.id);
        const average = this.calcAverage(valuation, quantity);
        return {
            id: item.id,
            name: item.name,
            code: item.code,
            valuation,
            quantity,
            average,
            valuationFormatted: this.formatNumber(valuation),
            quantityFormatted: this.formatNumber(quantity, { money: false }),
            averageFormatted: this.formatNumber(average, { money: false }),
            currencyCode: this.baseCurrency,
        };
    }
    itemsSection() {
        return (0, function_1.flow)(this.itemsMapper, (0, fp_1.when)(this.isItemsPostFilter, this.itemsFilter))(this.repository.inventoryItems);
    }
    totalSection(items) {
        const valuation = (0, lodash_1.sumBy)(items, (item) => item.valuation);
        const quantity = (0, lodash_1.sumBy)(items, (item) => item.quantity);
        return {
            valuation,
            quantity,
            valuationFormatted: this.formatTotalNumber(valuation),
            quantityFormatted: this.formatTotalNumber(quantity, { money: false }),
        };
    }
    reportData() {
        const items = this.itemsSection();
        const total = this.totalSection(items);
        return { items, total };
    }
}
exports.InventoryValuationSheet = InventoryValuationSheet;
//# sourceMappingURL=InventoryValuationSheet.js.map