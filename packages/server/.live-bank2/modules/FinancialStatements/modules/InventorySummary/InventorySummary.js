"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InventorySummaryReport = void 0;
const lodash_1 = require("lodash");
const FinancialSheet_1 = require("../../common/FinancialSheet");
const Report_types_1 = require("../../types/Report.types");
class InventorySummaryReport extends FinancialSheet_1.FinancialSheet {
    constructor(query, repository, meta) {
        super();
        this.filterNoneTransactions = (item) => {
            return (item.openingStock !== 0 || item.quantityIn !== 0 || item.quantityOut !== 0);
        };
        this.itemFilter = (item) => {
            return this.query.noneTransactions
                ? this.filterNoneTransactions(item)
                : true;
        };
        this.query = query;
        this.repository = repository;
        this.baseCurrency = meta.baseCurrency;
        this.numberFormat = this.query.numberFormat;
        this.dateFormat = meta.dateFormat || Report_types_1.DEFAULT_REPORT_META.dateFormat;
    }
    itemMapper(item) {
        const openingStock = this.repository.openingStockByItemId.get(item.id) ?? 0;
        const periodTotals = this.repository.periodTotalsByItemId.get(item.id) ?? {
            quantityIn: 0,
            quantityOut: 0,
        };
        const quantityIn = periodTotals.quantityIn;
        const quantityOut = periodTotals.quantityOut;
        const closingStock = openingStock + quantityIn - quantityOut;
        return {
            id: item.id,
            name: item.name,
            code: item.code,
            openingStock,
            quantityIn,
            quantityOut,
            closingStock,
            openingStockFormatted: this.formatNumber(openingStock, { money: false }),
            quantityInFormatted: this.formatNumber(quantityIn, { money: false }),
            quantityOutFormatted: this.formatNumber(quantityOut, { money: false }),
            closingStockFormatted: this.formatNumber(closingStock, { money: false }),
        };
    }
    itemsSection() {
        return this.repository.items
            .map((item) => this.itemMapper(item))
            .filter(this.itemFilter);
    }
    totalSection(items) {
        const openingStock = (0, lodash_1.sumBy)(items, 'openingStock');
        const quantityIn = (0, lodash_1.sumBy)(items, 'quantityIn');
        const quantityOut = (0, lodash_1.sumBy)(items, 'quantityOut');
        const closingStock = openingStock + quantityIn - quantityOut;
        return {
            openingStock,
            quantityIn,
            quantityOut,
            closingStock,
            openingStockFormatted: this.formatTotalNumber(openingStock, {
                money: false,
            }),
            quantityInFormatted: this.formatTotalNumber(quantityIn, { money: false }),
            quantityOutFormatted: this.formatTotalNumber(quantityOut, {
                money: false,
            }),
            closingStockFormatted: this.formatTotalNumber(closingStock, {
                money: false,
            }),
        };
    }
    reportData() {
        const items = this.itemsSection();
        const total = this.totalSection(items);
        return { items, total };
    }
}
exports.InventorySummaryReport = InventorySummaryReport;
//# sourceMappingURL=InventorySummary.js.map