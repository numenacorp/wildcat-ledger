"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BalanceSheetTable = void 0;
const function_1 = require("fp-ts/function");
const fp_1 = require("../../../../common/fp");
const lodash_1 = require("lodash");
const BalanceSheet_types_1 = require("./BalanceSheet.types");
const Table_utils_1 = require("../../utils/Table.utils");
const FinancialSheet_1 = require("../../common/FinancialSheet");
const BalanceSheetComparsionPreviousYear_1 = require("./BalanceSheetComparsionPreviousYear");
const constants_1 = require("./constants");
const BalanceSheetComparsionPreviousPeriod_1 = require("./BalanceSheetComparsionPreviousPeriod");
const BalanceSheetPercentage_1 = require("./BalanceSheetPercentage");
const FinancialSheetStructure_1 = require("../../common/FinancialSheetStructure");
const BalanceSheetBase_1 = require("./BalanceSheetBase");
const BalanceSheetTablePercentage_1 = require("./BalanceSheetTablePercentage");
const BalanceSheetTablePreviousYear_1 = require("./BalanceSheetTablePreviousYear");
const BalanceSheetTablePreviousPeriod_1 = require("./BalanceSheetTablePreviousPeriod");
const FinancialTable_1 = require("../../common/FinancialTable");
const BalanceSheetQuery_1 = require("./BalanceSheetQuery");
const BalanceSheetTableDatePeriods_1 = require("./BalanceSheetTableDatePeriods");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
class BalanceSheetTable extends (0, BalanceSheetTablePreviousPeriod_1.BalanceSheetTablePreviousPeriod)((0, function_1.flow)(BalanceSheetBase_1.BalanceSheetBase, FinancialTable_1.FinancialTable, FinancialSheetStructure_1.FinancialSheetStructure, BalanceSheetPercentage_1.BalanceSheetPercentage, BalanceSheetComparsionPreviousPeriod_1.BalanceSheetComparsionPreviousPeriod, BalanceSheetComparsionPreviousYear_1.BalanceSheetComparsionPreviousYear, BalanceSheetTablePercentage_1.BalanceSheetTablePercentage, BalanceSheetTableDatePeriods_1.BalanceSheetTableDatePeriods, BalanceSheetTablePreviousYear_1.BalanceSheetTablePreviousYear)(FinancialSheet_1.FinancialSheet)) {
    constructor(reportData, query, i18n) {
        super();
        this.isNodeType = (type) => (node) => {
            return node.nodeType === type;
        };
        this.commonColumnsAccessors = () => {
            return (0, function_1.flow)((0, fp_1.ifElse)((0, function_1.constant)(this.isDisplayColumnsBy(constants_1.DISPLAY_COLUMNS_BY.DATE_PERIODS)), (accessors) => [
                ...this.datePeriodsColumnsAccessors(),
                ...accessors,
            ], (accessors) => [
                ...this.totalColumnAccessor(),
                ...accessors,
            ]), (accessors) => [
                { key: tableColumnKeys_1.BALANCE_SHEET_COLUMN_KEYS.NAME, accessor: 'name' },
                ...accessors,
            ])([]);
        };
        this.totalColumnAccessor = () => {
            return (0, function_1.flow)((accessors) => [
                ...this.previousPeriodColumnAccessor(),
                ...accessors,
            ], (accessors) => [
                ...this.previousYearColumnAccessor(),
                ...accessors,
            ], (accessors) => [
                ...this.percentageColumnsAccessor(),
                ...accessors,
            ], (accessors) => [
                {
                    key: tableColumnKeys_1.BALANCE_SHEET_COLUMN_KEYS.TOTAL,
                    accessor: 'total.formattedAmount',
                },
                ...accessors,
            ])([]);
        };
        this.aggregateNodeTableRowsMapper = (node) => {
            const columns = this.commonColumnsAccessors();
            const meta = {
                rowTypes: [constants_1.IROW_TYPE.AGGREGATE],
                id: node.id,
            };
            return (0, Table_utils_1.tableRowMapper)(node, columns, meta);
        };
        this.accountsNodeTableRowsMapper = (node) => {
            const columns = this.commonColumnsAccessors();
            const meta = {
                rowTypes: [constants_1.IROW_TYPE.ACCOUNTS],
                id: node.id,
            };
            return (0, Table_utils_1.tableRowMapper)(node, columns, meta);
        };
        this.accountNodeTableRowsMapper = (node) => {
            const columns = this.commonColumnsAccessors();
            const meta = {
                rowTypes: [constants_1.IROW_TYPE.ACCOUNT],
                id: node.id,
            };
            return (0, Table_utils_1.tableRowMapper)(node, columns, meta);
        };
        this.netIncomeNodeTableRowsMapper = (node) => {
            const columns = this.commonColumnsAccessors();
            const meta = {
                rowTypes: [constants_1.IROW_TYPE.NET_INCOME],
                id: node.id,
            };
            return (0, Table_utils_1.tableRowMapper)(node, columns, meta);
        };
        this.nodeToTableRowsMapper = (node) => {
            if (this.isNodeType(BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_TYPE.AGGREGATE)(node)) {
                return this.aggregateNodeTableRowsMapper(node);
            }
            if (this.isNodeType(BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_TYPE.ACCOUNTS)(node)) {
                return this.accountsNodeTableRowsMapper(node);
            }
            if (this.isNodeType(BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_TYPE.ACCOUNT)(node)) {
                return this.accountNodeTableRowsMapper(node);
            }
            if (this.isNodeType(BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_TYPE.NET_INCOME)(node)) {
                return this.netIncomeNodeTableRowsMapper(node);
            }
            return undefined;
        };
        this.nodesToTableRowsMapper = (nodes) => {
            return this.mapNodesDeep(nodes, this.nodeToTableRowsMapper);
        };
        this.totalColumnChildren = () => {
            return (0, function_1.flow)((columns) => [
                ...this.previousPeriodColumns(),
                ...columns,
            ], (columns) => [
                ...this.getPreviousYearColumns(),
                ...columns,
            ], (columns) => [...this.percentageColumns(), ...columns], (0, fp_1.unless)(lodash_1.isEmpty, (columns) => [
                {
                    key: tableColumnKeys_1.BALANCE_SHEET_COLUMN_KEYS.TOTAL,
                    label: this.i18n.t('balance_sheet.total'),
                },
                ...columns,
            ]))([]);
        };
        this.totalColumn = () => {
            return [
                {
                    key: tableColumnKeys_1.BALANCE_SHEET_COLUMN_KEYS.TOTAL,
                    label: this.i18n.t('balance_sheet.total'),
                    children: this.totalColumnChildren(),
                },
            ];
        };
        this.tableRows = () => {
            return (0, function_1.flow)(this.nodesToTableRowsMapper, this.addTotalRows)(this.reportData);
        };
        this.tableColumns = () => {
            return (0, function_1.flow)((0, fp_1.ifElse)(this.query.isDatePeriodsColumnsType, (columns) => [...this.datePeriodsColumns(), ...columns], (columns) => [...this.totalColumn(), ...columns]), (columns) => [
                {
                    key: tableColumnKeys_1.BALANCE_SHEET_COLUMN_KEYS.NAME,
                    label: this.i18n.t('balance_sheet.account_name'),
                },
                ...columns,
            ], this.tableColumnsCellIndexing)([]);
        };
        this.reportData = reportData;
        this.query = new BalanceSheetQuery_1.BalanceSheetQuery(query);
        this.i18n = i18n;
    }
}
exports.BalanceSheetTable = BalanceSheetTable;
//# sourceMappingURL=BalanceSheetTable.js.map