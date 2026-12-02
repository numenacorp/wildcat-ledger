"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InventorySummaryTable = void 0;
const function_1 = require("fp-ts/function");
const lodash_1 = require("lodash");
const fp_1 = require("../../../../common/fp");
const constants_1 = require("./constants");
const FinancialTable_1 = require("../../common/FinancialTable");
const FinancialSheetStructure_1 = require("../../common/FinancialSheetStructure");
const FinancialSheet_1 = require("../../common/FinancialSheet");
const Table_utils_1 = require("../../utils/Table.utils");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
class InventorySummaryTable extends (0, function_1.flow)(FinancialTable_1.FinancialTable, FinancialSheetStructure_1.FinancialSheetStructure)(FinancialSheet_1.FinancialSheet) {
    constructor(data, i18n) {
        super();
        this.itemMap = (item) => {
            return (0, Table_utils_1.tableRowMapper)(item, this.commonTableAccessors(), {
                rowTypes: [constants_1.ROW_TYPE.ITEM],
                id: item.id,
            });
        };
        this.itemsMap = (items) => {
            return items.map(this.itemMap);
        };
        this.totalMap = (total) => {
            return (0, Table_utils_1.tableRowMapper)(total, this.commonTableAccessors(), {
                rowTypes: [constants_1.ROW_TYPE.TOTAL],
            });
        };
        this.data = data;
        this.i18n = i18n;
    }
    commonTableAccessors() {
        return [
            {
                key: tableColumnKeys_1.INVENTORY_SUMMARY_COLUMN_KEYS.ITEM_NAME,
                accessor: 'name',
            },
            {
                key: tableColumnKeys_1.INVENTORY_SUMMARY_COLUMN_KEYS.OPENING_STOCK,
                accessor: 'openingStockFormatted',
            },
            {
                key: tableColumnKeys_1.INVENTORY_SUMMARY_COLUMN_KEYS.QUANTITY_IN,
                accessor: 'quantityInFormatted',
            },
            {
                key: tableColumnKeys_1.INVENTORY_SUMMARY_COLUMN_KEYS.QUANTITY_OUT,
                accessor: 'quantityOutFormatted',
            },
            {
                key: tableColumnKeys_1.INVENTORY_SUMMARY_COLUMN_KEYS.CLOSING_STOCK,
                accessor: 'closingStockFormatted',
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
                key: tableColumnKeys_1.INVENTORY_SUMMARY_COLUMN_KEYS.ITEM_NAME,
                label: this.i18n.t('inventory_summary.item_name'),
            },
            {
                key: tableColumnKeys_1.INVENTORY_SUMMARY_COLUMN_KEYS.OPENING_STOCK,
                label: this.i18n.t('inventory_summary.opening_stock'),
            },
            {
                key: tableColumnKeys_1.INVENTORY_SUMMARY_COLUMN_KEYS.QUANTITY_IN,
                label: this.i18n.t('inventory_summary.quantity_in'),
            },
            {
                key: tableColumnKeys_1.INVENTORY_SUMMARY_COLUMN_KEYS.QUANTITY_OUT,
                label: this.i18n.t('inventory_summary.quantity_out'),
            },
            {
                key: tableColumnKeys_1.INVENTORY_SUMMARY_COLUMN_KEYS.CLOSING_STOCK,
                label: this.i18n.t('inventory_summary.closing_stock'),
            },
        ];
        return this.tableColumnsCellIndexing(columns);
    }
}
exports.InventorySummaryTable = InventorySummaryTable;
//# sourceMappingURL=InventorySummaryTable.js.map