"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfitLossSheetTable = void 0;
const function_1 = require("fp-ts/function");
const fp_1 = require("../../../../common/fp");
const lodash_1 = require("lodash");
const ProfitLossSheet_types_1 = require("./ProfitLossSheet.types");
const ProfitLossSheetBase_1 = require("./ProfitLossSheetBase");
const ProfitLossSheetTablePercentage_1 = require("./ProfitLossSheetTablePercentage");
const ProfitLossSheetQuery_1 = require("./ProfitLossSheetQuery");
const ProfitLossTablePreviousPeriod_1 = require("./ProfitLossTablePreviousPeriod");
const ProfitLossTablePreviousYear_1 = require("./ProfitLossTablePreviousYear");
const ProfitLossSheetTableDatePeriods_1 = require("./ProfitLossSheetTableDatePeriods");
const FinancialSheetStructure_1 = require("../../common/FinancialSheetStructure");
const FinancialTable_1 = require("../../common/FinancialTable");
const Table_utils_1 = require("../../utils/Table.utils");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
class ProfitLossSheetTable extends (0, function_1.flow)(ProfitLossTablePreviousPeriod_1.ProfitLossTablePreviousPeriod, ProfitLossTablePreviousYear_1.ProfitLossTablePreviousYear, ProfitLossSheetTablePercentage_1.ProfitLossSheetTablePercentage, ProfitLossSheetTableDatePeriods_1.ProfitLossSheetTableDatePeriods, ProfitLossSheetBase_1.ProfitLossSheetBase, FinancialSheetStructure_1.FinancialSheetStructure, FinancialTable_1.FinancialTable)(class {
}) {
    constructor(data, query, i18n) {
        super();
        this.totalColumnAccessor = () => {
            return (0, function_1.flow)((0, fp_1.when)(this.query.isPreviousPeriodActive, (accessors) => [
                ...this.previousPeriodColumnAccessor(),
                ...accessors,
            ]), (0, fp_1.when)(this.query.isPreviousYearActive, (accessors) => [
                ...this.previousYearColumnAccessor(),
                ...accessors,
            ]), (accessors) => [
                ...this.percentageColumnsAccessor(),
                ...accessors,
            ], (accessors) => [
                {
                    key: tableColumnKeys_1.PROFIT_LOSS_COLUMN_KEYS.TOTAL,
                    accessor: 'total.formattedAmount',
                },
                ...accessors,
            ])([]);
        };
        this.commonColumnsAccessors = () => {
            return (0, function_1.flow)((0, fp_1.ifElse)(this.query.isDatePeriodsColumnsType, (accessors) => [
                ...this.datePeriodsColumnsAccessors(),
                ...accessors,
            ], (accessors) => [
                ...this.totalColumnAccessor(),
                ...accessors,
            ]), (accessors) => [
                { key: tableColumnKeys_1.PROFIT_LOSS_COLUMN_KEYS.NAME, accessor: 'name' },
                ...accessors,
            ])([]);
        };
        this.accountNodeToTableRow = (node) => {
            const columns = this.commonColumnsAccessors();
            const meta = {
                rowTypes: [ProfitLossSheet_types_1.ProfitLossSheetRowType.ACCOUNT],
                id: node.id,
            };
            return (0, Table_utils_1.tableRowMapper)(node, columns, meta);
        };
        this.accountsNodeToTableRow = (node) => {
            const columns = this.commonColumnsAccessors();
            const meta = {
                rowTypes: [ProfitLossSheet_types_1.ProfitLossSheetRowType.ACCOUNTS],
                id: node.id,
            };
            return (0, Table_utils_1.tableRowMapper)(node, columns, meta);
        };
        this.equationNodeToTableRow = (node) => {
            const columns = this.commonColumnsAccessors();
            const meta = {
                rowTypes: [ProfitLossSheet_types_1.ProfitLossSheetRowType.TOTAL],
                id: node.id,
            };
            return (0, Table_utils_1.tableRowMapper)(node, columns, meta);
        };
        this.nodeToTableRowCompose = (node) => {
            if (this.isNodeType(ProfitLossSheet_types_1.ProfitLossNodeType.ACCOUNTS)(node)) {
                return this.accountsNodeToTableRow(node);
            }
            if (this.isNodeType(ProfitLossSheet_types_1.ProfitLossNodeType.EQUATION)(node)) {
                return this.equationNodeToTableRow(node);
            }
            if (this.isNodeType(ProfitLossSheet_types_1.ProfitLossNodeType.ACCOUNT)(node)) {
                return this.accountNodeToTableRow(node);
            }
            return undefined;
        };
        this.nodesToTableRowsCompose = (nodes) => {
            return this.mapNodesDeep(nodes, this.nodeToTableRowCompose);
        };
        this.tableRows = () => {
            return (0, function_1.flow)(this.nodesToTableRowsCompose, this.addTotalRows)(this.reportData);
        };
        this.tableColumnChildren = () => {
            return (0, function_1.flow)((0, fp_1.when)(this.query.isPreviousPeriodActive, (columns) => [
                ...this.getPreviousPeriodColumns(),
                ...columns,
            ]), (0, fp_1.when)(this.query.isPreviousYearActive, (columns) => [
                ...this.getPreviousYearColumns(),
                ...columns,
            ]), (columns) => [...this.percentageColumns(), ...columns], (0, fp_1.unless)(lodash_1.isEmpty, (columns) => [
                {
                    key: tableColumnKeys_1.PROFIT_LOSS_COLUMN_KEYS.TOTAL,
                    label: this.i18n.t('profit_loss_sheet.total'),
                },
                ...columns,
            ]))([]);
        };
        this.totalColumn = () => {
            return [
                {
                    key: tableColumnKeys_1.PROFIT_LOSS_COLUMN_KEYS.TOTAL,
                    label: this.i18n.t('profit_loss_sheet.total'),
                    children: this.tableColumnChildren(),
                },
            ];
        };
        this.tableColumns = () => {
            return (0, function_1.flow)((0, fp_1.ifElse)(this.query.isDatePeriodsColumnsType, (columns) => [...this.datePeriodsColumns(), ...columns], (columns) => [...this.totalColumn(), ...columns]), (columns) => [
                {
                    key: tableColumnKeys_1.PROFIT_LOSS_COLUMN_KEYS.NAME,
                    label: this.i18n.t('profit_loss_sheet.account_name'),
                },
                ...columns,
            ], this.tableColumnsCellIndexing)([]);
        };
        this.query = new ProfitLossSheetQuery_1.ProfitLossSheetQuery(query);
        this.reportData = data;
        this.i18n = i18n;
    }
}
exports.ProfitLossSheetTable = ProfitLossSheetTable;
//# sourceMappingURL=ProfitLossSheetTable.js.map