"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InventoryItemDetailsTable = void 0;
const function_1 = require("fp-ts/function");
const Table_utils_1 = require("../../utils/Table.utils");
const deepdash_1 = require("../../../../utils/deepdash");
const fp_1 = require("../../../../common/fp");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
var IROW_TYPE;
(function (IROW_TYPE) {
    IROW_TYPE["ITEM"] = "ITEM";
    IROW_TYPE["TRANSACTION"] = "TRANSACTION";
    IROW_TYPE["CLOSING_ENTRY"] = "CLOSING_ENTRY";
    IROW_TYPE["OPENING_ENTRY"] = "OPENING_ENTRY";
})(IROW_TYPE || (IROW_TYPE = {}));
const MAP_CONFIG = { childrenPath: 'children', pathFormat: 'array' };
class InventoryItemDetailsTable {
    constructor(reportStatement, i18n) {
        this.itemNodeMapper = (item) => {
            const columns = [{ key: 'item_name', accessor: 'name' }];
            return (0, Table_utils_1.tableRowMapper)(item, columns, {
                rowTypes: [IROW_TYPE.ITEM],
            });
        };
        this.itemTransactionNodeMapper = (transaction) => {
            const columns = [
                {
                    key: tableColumnKeys_1.INVENTORY_ITEM_DETAILS_COLUMN_KEYS.DATE,
                    accessor: 'date.formattedDate',
                },
                {
                    key: tableColumnKeys_1.INVENTORY_ITEM_DETAILS_COLUMN_KEYS.TRANSACTION_TYPE,
                    accessor: 'transactionType',
                },
                {
                    key: tableColumnKeys_1.INVENTORY_ITEM_DETAILS_COLUMN_KEYS.TRANSACTION_ID,
                    accessor: 'transactionNumber',
                },
                {
                    key: 'quantity_movement',
                    accessor: 'quantityMovement.formattedNumber',
                },
                {
                    key: tableColumnKeys_1.INVENTORY_ITEM_DETAILS_COLUMN_KEYS.RATE,
                    accessor: 'rate.formattedNumber',
                },
                {
                    key: tableColumnKeys_1.INVENTORY_ITEM_DETAILS_COLUMN_KEYS.TOTAL,
                    accessor: 'total.formattedNumber',
                },
                {
                    key: tableColumnKeys_1.INVENTORY_ITEM_DETAILS_COLUMN_KEYS.VALUE,
                    accessor: 'valueMovement.formattedNumber',
                },
                {
                    key: tableColumnKeys_1.INVENTORY_ITEM_DETAILS_COLUMN_KEYS.PROFIT_MARGIN,
                    accessor: 'profitMargin.formattedNumber',
                },
                {
                    key: tableColumnKeys_1.INVENTORY_ITEM_DETAILS_COLUMN_KEYS.RUNNING_QUANTITY,
                    accessor: 'runningQuantity.formattedNumber',
                },
                {
                    key: 'running_valuation',
                    accessor: 'runningValuation.formattedNumber',
                },
            ];
            return (0, Table_utils_1.tableRowMapper)(transaction, columns, {
                rowTypes: [IROW_TYPE.TRANSACTION],
            });
        };
        this.openingNodeMapper = (transaction) => {
            const columns = [
                {
                    key: tableColumnKeys_1.INVENTORY_ITEM_DETAILS_COLUMN_KEYS.DATE,
                    accessor: 'date.formattedDate',
                },
                {
                    key: 'closing',
                    value: this.i18n.t('inventory_item_details.opening_balance'),
                },
                { key: 'empty', value: '' },
                {
                    key: tableColumnKeys_1.INVENTORY_ITEM_DETAILS_COLUMN_KEYS.QUANTITY,
                    accessor: 'quantity.formattedNumber',
                },
                { key: 'empty', value: '' },
                { key: 'empty', value: '' },
                {
                    key: tableColumnKeys_1.INVENTORY_ITEM_DETAILS_COLUMN_KEYS.VALUE,
                    accessor: 'value.formattedNumber',
                },
            ];
            return (0, Table_utils_1.tableRowMapper)(transaction, columns, {
                rowTypes: [IROW_TYPE.OPENING_ENTRY],
            });
        };
        this.closingNodeMapper = (transaction) => {
            const columns = [
                {
                    key: tableColumnKeys_1.INVENTORY_ITEM_DETAILS_COLUMN_KEYS.DATE,
                    accessor: 'date.formattedDate',
                },
                {
                    key: 'closing',
                    value: this.i18n.t('inventory_item_details.closing_balance'),
                },
                { key: 'empty', value: '' },
                {
                    key: tableColumnKeys_1.INVENTORY_ITEM_DETAILS_COLUMN_KEYS.QUANTITY,
                    accessor: 'quantity.formattedNumber',
                },
                { key: 'empty', value: '' },
                { key: 'empty', value: '' },
                {
                    key: tableColumnKeys_1.INVENTORY_ITEM_DETAILS_COLUMN_KEYS.VALUE,
                    accessor: 'value.formattedNumber',
                },
                { key: 'profitMargin', accessor: 'profitMargin.formattedNumber' },
            ];
            return (0, Table_utils_1.tableRowMapper)(transaction, columns, {
                rowTypes: [IROW_TYPE.CLOSING_ENTRY],
            });
        };
        this.isNodeTypeEquals = (type, node) => {
            return node.nodeType === type;
        };
        this.itemMapper = (node) => {
            console.log(node, 'node');
            return (0, function_1.flow)((0, fp_1.when)((n) => this.isNodeTypeEquals('transaction', n), (n) => this.itemTransactionNodeMapper(n)), (0, fp_1.when)((n) => this.isNodeTypeEquals('item', n), (n) => this.itemNodeMapper(n)), (0, fp_1.when)((n) => this.isNodeTypeEquals('CLOSING_ENTRY', n), (n) => this.closingNodeMapper(n)), (0, fp_1.when)((n) => this.isNodeTypeEquals('OPENING_ENTRY', n), (n) => this.openingNodeMapper(n)))(node);
        };
        this.itemsMapper = (items) => {
            return (0, deepdash_1.mapValuesDeep)(items, this.itemMapper, MAP_CONFIG);
        };
        this.tableRows = () => {
            return this.itemsMapper(this.report.data);
        };
        this.tableColumns = () => {
            return [
                {
                    key: tableColumnKeys_1.INVENTORY_ITEM_DETAILS_COLUMN_KEYS.DATE,
                    label: this.i18n.t('inventory_item_details.date'),
                },
                {
                    key: tableColumnKeys_1.INVENTORY_ITEM_DETAILS_COLUMN_KEYS.TRANSACTION_TYPE,
                    label: this.i18n.t('inventory_item_details.transaction_type'),
                },
                {
                    key: tableColumnKeys_1.INVENTORY_ITEM_DETAILS_COLUMN_KEYS.TRANSACTION_ID,
                    label: this.i18n.t('inventory_item_details.transaction_number'),
                },
                {
                    key: tableColumnKeys_1.INVENTORY_ITEM_DETAILS_COLUMN_KEYS.QUANTITY,
                    label: this.i18n.t('inventory_item_details.quantity'),
                },
                {
                    key: tableColumnKeys_1.INVENTORY_ITEM_DETAILS_COLUMN_KEYS.RATE,
                    label: this.i18n.t('inventory_item_details.rate'),
                },
                {
                    key: tableColumnKeys_1.INVENTORY_ITEM_DETAILS_COLUMN_KEYS.TOTAL,
                    label: this.i18n.t('inventory_item_details.total'),
                },
                {
                    key: tableColumnKeys_1.INVENTORY_ITEM_DETAILS_COLUMN_KEYS.VALUE,
                    label: this.i18n.t('inventory_item_details.value'),
                },
                {
                    key: tableColumnKeys_1.INVENTORY_ITEM_DETAILS_COLUMN_KEYS.PROFIT_MARGIN,
                    label: this.i18n.t('inventory_item_details.profit_margin'),
                },
                {
                    key: tableColumnKeys_1.INVENTORY_ITEM_DETAILS_COLUMN_KEYS.RUNNING_QUANTITY,
                    label: this.i18n.t('inventory_item_details.running_quantity'),
                },
                {
                    key: tableColumnKeys_1.INVENTORY_ITEM_DETAILS_COLUMN_KEYS.RUNNING_VALUE,
                    label: this.i18n.t('inventory_item_details.running_value'),
                },
            ];
        };
        this.report = reportStatement;
        this.i18n = i18n;
    }
}
exports.InventoryItemDetailsTable = InventoryItemDetailsTable;
//# sourceMappingURL=InventoryItemDetailsTable.js.map