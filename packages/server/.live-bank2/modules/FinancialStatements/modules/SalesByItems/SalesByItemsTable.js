"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalesByItemsTable = void 0;
const function_1 = require("fp-ts/function");
const lodash_1 = require("lodash");
const fp_1 = require("../../../../common/fp");
const constants_1 = require("./constants");
const FinancialTable_1 = require("../../common/FinancialTable");
const FinancialSheetStructure_1 = require("../../common/FinancialSheetStructure");
const FinancialSheet_1 = require("../../common/FinancialSheet");
const Table_utils_1 = require("../../utils/Table.utils");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
class SalesByItemsTable extends (0, function_1.flow)(FinancialTable_1.FinancialTable, FinancialSheetStructure_1.FinancialSheetStructure)(FinancialSheet_1.FinancialSheet) {
    constructor(data, i18n) {
        super();
        this.itemMap = (item) => {
            const columns = this.commonTableAccessors();
            const meta = {
                rowTypes: [constants_1.ROW_TYPE.ITEM],
            };
            return (0, Table_utils_1.tableRowMapper)(item, columns, meta);
        };
        this.itemsMap = (items) => {
            return items.map(this.itemMap);
        };
        this.totalMap = (total) => {
            const columns = this.commonTableAccessors();
            const meta = {
                rowTypes: [constants_1.ROW_TYPE.TOTAL],
            };
            return (0, Table_utils_1.tableRowMapper)(total, columns, meta);
        };
        this.data = data;
        this.i18n = i18n;
    }
    commonTableAccessors() {
        return [
            { key: tableColumnKeys_1.SALES_BY_ITEMS_COLUMN_KEYS.ITEM_NAME, accessor: 'name' },
            {
                key: tableColumnKeys_1.SALES_BY_ITEMS_COLUMN_KEYS.SOLD_QUANTITY,
                accessor: 'quantitySoldFormatted',
            },
            {
                key: tableColumnKeys_1.SALES_BY_ITEMS_COLUMN_KEYS.SOLD_AMOUNT,
                accessor: 'soldCostFormatted',
            },
            {
                key: tableColumnKeys_1.SALES_BY_ITEMS_COLUMN_KEYS.AVERAGE_PRICE,
                accessor: 'averageSellPriceFormatted',
            },
        ];
    }
    tableData() {
        const itemsRows = this.itemsMap(this.data.items);
        const totalRow = this.totalMap(this.data.total);
        return (0, fp_1.when)((0, function_1.constant)(!(0, lodash_1.isEmpty)(itemsRows)), (rows) => [
            ...rows,
            totalRow,
        ])([...itemsRows]);
    }
    tableColumns() {
        const columns = [
            {
                key: tableColumnKeys_1.SALES_BY_ITEMS_COLUMN_KEYS.ITEM_NAME,
                label: this.i18n.t('sales_by_items.item_name'),
            },
            {
                key: tableColumnKeys_1.SALES_BY_ITEMS_COLUMN_KEYS.SOLD_QUANTITY,
                label: this.i18n.t('sales_by_items.sold_quantity'),
            },
            {
                key: tableColumnKeys_1.SALES_BY_ITEMS_COLUMN_KEYS.SOLD_AMOUNT,
                label: this.i18n.t('sales_by_items.sold_amount'),
            },
            {
                key: tableColumnKeys_1.SALES_BY_ITEMS_COLUMN_KEYS.AVERAGE_PRICE,
                label: this.i18n.t('sales_by_items.average_price'),
            },
        ];
        return this.tableColumnsCellIndexing(columns);
    }
}
exports.SalesByItemsTable = SalesByItemsTable;
//# sourceMappingURL=SalesByItemsTable.js.map