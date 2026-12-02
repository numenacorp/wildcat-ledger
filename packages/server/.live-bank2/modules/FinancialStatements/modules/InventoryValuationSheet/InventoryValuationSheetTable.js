"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InventoryValuationSheetTable = void 0;
const function_1 = require("fp-ts/function");
const lodash_1 = require("lodash");
const fp_1 = require("../../../../common/fp");
const _constants_1 = require("./_constants");
const FinancialTable_1 = require("../../common/FinancialTable");
const FinancialSheetStructure_1 = require("../../common/FinancialSheetStructure");
const FinancialSheet_1 = require("../../common/FinancialSheet");
const Table_utils_1 = require("../../utils/Table.utils");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
class InventoryValuationSheetTable extends (0, function_1.flow)(FinancialTable_1.FinancialTable, FinancialSheetStructure_1.FinancialSheetStructure)(FinancialSheet_1.FinancialSheet) {
    constructor(data, i18n) {
        super();
        this.totalRowMapper = (total) => {
            const accessors = this.commonColumnsAccessors();
            const meta = {
                rowTypes: [_constants_1.ROW_TYPE.TOTAL],
            };
            return (0, Table_utils_1.tableRowMapper)(total, accessors, meta);
        };
        this.itemRowMapper = (item) => {
            const accessors = this.commonColumnsAccessors();
            const meta = {
                rowTypes: [_constants_1.ROW_TYPE.ITEM],
            };
            return (0, Table_utils_1.tableRowMapper)(item, accessors, meta);
        };
        this.itemsRowsMapper = (items) => {
            return items.map(this.itemRowMapper);
        };
        this.data = data;
        this.i18n = i18n;
    }
    commonColumnsAccessors() {
        return [
            { key: tableColumnKeys_1.INVENTORY_VALUATION_COLUMN_KEYS.ITEM_NAME, accessor: 'name' },
            {
                key: tableColumnKeys_1.INVENTORY_VALUATION_COLUMN_KEYS.QUANTITY,
                accessor: 'quantityFormatted',
            },
            {
                key: tableColumnKeys_1.INVENTORY_VALUATION_COLUMN_KEYS.VALUATION,
                accessor: 'valuationFormatted',
            },
            {
                key: tableColumnKeys_1.INVENTORY_VALUATION_COLUMN_KEYS.AVERAGE,
                accessor: 'averageFormatted',
            },
        ];
    }
    tableRows() {
        const itemsRows = this.itemsRowsMapper(this.data.items);
        const totalRow = this.totalRowMapper(this.data.total);
        return (0, fp_1.when)((0, function_1.constant)(!(0, lodash_1.isEmpty)(itemsRows)), (rows) => [
            ...rows,
            totalRow,
        ])([...itemsRows]);
    }
    tableColumns() {
        const columns = [
            {
                key: tableColumnKeys_1.INVENTORY_VALUATION_COLUMN_KEYS.ITEM_NAME,
                label: this.i18n.t('inventory_valuation.item_name'),
            },
            {
                key: tableColumnKeys_1.INVENTORY_VALUATION_COLUMN_KEYS.QUANTITY,
                label: this.i18n.t('inventory_valuation.quantity'),
            },
            {
                key: tableColumnKeys_1.INVENTORY_VALUATION_COLUMN_KEYS.VALUATION,
                label: this.i18n.t('inventory_valuation.valuation'),
            },
            {
                key: tableColumnKeys_1.INVENTORY_VALUATION_COLUMN_KEYS.AVERAGE,
                label: this.i18n.t('inventory_valuation.average'),
            },
        ];
        return this.tableColumnsCellIndexing(columns);
    }
}
exports.InventoryValuationSheetTable = InventoryValuationSheetTable;
//# sourceMappingURL=InventoryValuationSheetTable.js.map