"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PurchasesByItemsTable = void 0;
const function_1 = require("fp-ts/function");
const lodash_1 = require("lodash");
const fp_1 = require("../../../../common/fp");
const _types_1 = require("./_types");
const FinancialTable_1 = require("../../common/FinancialTable");
const FinancialSheetStructure_1 = require("../../common/FinancialSheetStructure");
const FinancialSheet_1 = require("../../common/FinancialSheet");
const Table_utils_1 = require("../../utils/Table.utils");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
class PurchasesByItemsTable extends (0, function_1.flow)(FinancialSheetStructure_1.FinancialSheetStructure, FinancialTable_1.FinancialTable)(FinancialSheet_1.FinancialSheet) {
    constructor(data, i18n) {
        super();
        this.itemMap = (item) => {
            const columns = this.commonTableAccessors();
            const meta = {
                rowTypes: [_types_1.ROW_TYPE.ITEM],
            };
            return (0, Table_utils_1.tableRowMapper)(item, columns, meta);
        };
        this.itemsMap = (items) => {
            return items.map(this.itemMap);
        };
        this.totalNodeMap = (total) => {
            const columns = this.commonTableAccessors();
            const meta = {
                rowTypes: [_types_1.ROW_TYPE.TOTAL],
            };
            return (0, Table_utils_1.tableRowMapper)(total, columns, meta);
        };
        this.data = data;
        this.i18n = i18n;
    }
    commonTableAccessors() {
        return [
            { key: tableColumnKeys_1.PURCHASES_BY_ITEMS_COLUMN_KEYS.ITEM_NAME, accessor: 'name' },
            {
                key: tableColumnKeys_1.PURCHASES_BY_ITEMS_COLUMN_KEYS.QUANTITY_PURCHASES,
                accessor: 'quantityPurchasedFormatted',
            },
            {
                key: tableColumnKeys_1.PURCHASES_BY_ITEMS_COLUMN_KEYS.PURCHASE_AMOUNT,
                accessor: 'purchaseCostFormatted',
            },
            {
                key: tableColumnKeys_1.PURCHASES_BY_ITEMS_COLUMN_KEYS.AVERAGE_COST,
                accessor: 'averageCostPriceFormatted',
            },
        ];
    }
    commonTableColumns() {
        return [
            {
                label: this.i18n.t('purchases_by_items.item_name'),
                key: tableColumnKeys_1.PURCHASES_BY_ITEMS_COLUMN_KEYS.ITEM_NAME,
            },
            {
                label: this.i18n.t('purchases_by_items.quantity_purchased'),
                key: tableColumnKeys_1.PURCHASES_BY_ITEMS_COLUMN_KEYS.QUANTITY_PURCHASES,
            },
            {
                label: this.i18n.t('purchases_by_items.purchase_amount'),
                key: tableColumnKeys_1.PURCHASES_BY_ITEMS_COLUMN_KEYS.PURCHASE_AMOUNT,
            },
            {
                label: this.i18n.t('purchases_by_items.average_price'),
                key: tableColumnKeys_1.PURCHASES_BY_ITEMS_COLUMN_KEYS.AVERAGE_COST,
            },
        ];
    }
    tableColumns() {
        const columns = this.commonTableColumns();
        return this.tableColumnsCellIndexing(columns);
    }
    tableData() {
        const itemsRows = this.itemsMap(this.data.items);
        const totalRow = this.totalNodeMap(this.data.total);
        return (0, fp_1.when)((0, function_1.constant)(!(0, lodash_1.isEmpty)(itemsRows)), (rows) => [
            ...rows,
            totalRow,
        ])(itemsRows);
    }
}
exports.PurchasesByItemsTable = PurchasesByItemsTable;
//# sourceMappingURL=PurchasesByItemsTable.js.map