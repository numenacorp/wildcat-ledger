"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrialBalanceSheetTable = void 0;
const function_1 = require("fp-ts/function");
const lodash_1 = require("lodash");
const fp_1 = require("../../../../common/fp");
const FinancialSheet_1 = require("../../common/FinancialSheet");
const FinancialTable_1 = require("../../common/FinancialTable");
const FinancialSheetStructure_1 = require("../../common/FinancialSheetStructure");
const Table_utils_1 = require("../../utils/Table.utils");
const _constants_1 = require("./_constants");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
class TrialBalanceSheetTable extends (0, function_1.flow)(FinancialSheetStructure_1.FinancialSheetStructure, FinancialTable_1.FinancialTable)(FinancialSheet_1.FinancialSheet) {
    constructor(data, query, i18n) {
        super();
        this.commonColumnsAccessors = () => {
            return [
                { key: tableColumnKeys_1.TRIAL_BALANCE_COLUMN_KEYS.ACCOUNT, accessor: 'formattedName' },
                { key: tableColumnKeys_1.TRIAL_BALANCE_COLUMN_KEYS.DEBIT, accessor: 'formattedDebit' },
                { key: tableColumnKeys_1.TRIAL_BALANCE_COLUMN_KEYS.CREDIT, accessor: 'formattedCredit' },
                { key: tableColumnKeys_1.TRIAL_BALANCE_COLUMN_KEYS.TOTAL, accessor: 'formattedBalance' },
            ];
        };
        this.accountNodeTableRowsMapper = (node) => {
            const columns = this.commonColumnsAccessors();
            const meta = {
                rowTypes: [_constants_1.IROW_TYPE.ACCOUNT],
                id: node.id,
            };
            return (0, Table_utils_1.tableRowMapper)(node, columns, meta);
        };
        this.totalNodeTableRowsMapper = (node) => {
            const columns = this.commonColumnsAccessors();
            const meta = {
                rowTypes: [_constants_1.IROW_TYPE.TOTAL],
                id: 'total',
            };
            return (0, Table_utils_1.tableRowMapper)(node, columns, meta);
        };
        this.accountsToTableRowsMap = (nodes) => {
            return this.mapNodesDeep(nodes, this.accountNodeTableRowsMapper);
        };
        this.accountsTableRows = () => {
            return this.accountsToTableRowsMap(this.data.accounts);
        };
        this.totalTableRow = () => {
            return this.totalNodeTableRowsMapper(this.data.total);
        };
        this.tableRows = () => {
            return (0, fp_1.unless)((rows) => (0, lodash_1.isEmpty)(rows), (rows) => [...rows, this.totalTableRow()])([...this.accountsTableRows()]);
        };
        this.tableColumns = () => {
            return (0, function_1.flow)((columns) => [
                {
                    key: tableColumnKeys_1.TRIAL_BALANCE_COLUMN_KEYS.ACCOUNT,
                    label: this.i18n.t('trial_balance_sheet.account'),
                },
                {
                    key: tableColumnKeys_1.TRIAL_BALANCE_COLUMN_KEYS.DEBIT,
                    label: this.i18n.t('trial_balance_sheet.debit'),
                },
                {
                    key: tableColumnKeys_1.TRIAL_BALANCE_COLUMN_KEYS.CREDIT,
                    label: this.i18n.t('trial_balance_sheet.credit'),
                },
                {
                    key: tableColumnKeys_1.TRIAL_BALANCE_COLUMN_KEYS.TOTAL,
                    label: this.i18n.t('trial_balance_sheet.total'),
                },
                ...columns,
            ], this.tableColumnsCellIndexing)([]);
        };
        this.data = data;
        this.query = query;
        this.i18n = i18n;
    }
}
exports.TrialBalanceSheetTable = TrialBalanceSheetTable;
//# sourceMappingURL=TrialBalanceSheetTable.js.map