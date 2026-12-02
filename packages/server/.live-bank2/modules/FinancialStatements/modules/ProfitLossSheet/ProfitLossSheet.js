"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const function_1 = require("fp-ts/function");
const fp_1 = require("../../../../common/fp");
const ProfitLossSheet_types_1 = require("./ProfitLossSheet.types");
const ProfitLossSchema_1 = require("./ProfitLossSchema");
const ProfitLossSheetPercentage_1 = require("./ProfitLossSheetPercentage");
const ProfitLossSheetQuery_1 = require("./ProfitLossSheetQuery");
const ProfitLossSheetBase_1 = require("./ProfitLossSheetBase");
const ProfitLossSheetDatePeriods_1 = require("./ProfitLossSheetDatePeriods");
const ProfitLossSheetPreviousYear_1 = require("./ProfitLossSheetPreviousYear");
const ProfitLossSheetPreviousPeriod_1 = require("./ProfitLossSheetPreviousPeriod");
const ProfitLossSheetFilter_1 = require("./ProfitLossSheetFilter");
const FinancialDateRanges_1 = require("../../common/FinancialDateRanges");
const FinancialEvaluateEquation_1 = require("../../common/FinancialEvaluateEquation");
const FinancialSheetStructure_1 = require("../../common/FinancialSheetStructure");
const FinancialSheet_1 = require("../../common/FinancialSheet");
const flat_to_nested_array_1 = require("../../../../utils/flat-to-nested-array");
const Report_types_1 = require("../../types/Report.types");
const _utils_1 = require("./_utils");
class ProfitLossSheet extends (0, ProfitLossSheetPreviousYear_1.ProfitLossSheetPreviousYear)((0, function_1.flow)(ProfitLossSheetPreviousPeriod_1.ProfitLossSheetPreviousPeriod, ProfitLossSheetPercentage_1.ProfitLossSheetPercentage, ProfitLossSheetDatePeriods_1.ProfitLossSheetDatePeriods, ProfitLossSheetFilter_1.ProfitLossSheetFilter, ProfitLossSchema_1.ProfitLossShema, ProfitLossSheetBase_1.ProfitLossSheetBase, FinancialDateRanges_1.FinancialDateRanges, FinancialEvaluateEquation_1.FinancialEvaluateEquation, FinancialSheetStructure_1.FinancialSheetStructure)(FinancialSheet_1.FinancialSheet)) {
    constructor(repository, query, i18n, meta) {
        super();
        this.accountNodeMapper = (account) => {
            const accountIds = this.repository.getAccountsIdsIncludingChildren(account.id);
            const total = this.repository.totalAccountsLedger
                .whereAccountsIds(accountIds)
                .getClosingBalance();
            return {
                id: account.id,
                name: account.name,
                nodeType: ProfitLossSheet_types_1.ProfitLossNodeType.ACCOUNT,
                total: this.getAmountMeta(total),
            };
        };
        this.accountNodeCompose = (account) => {
            return (0, function_1.flow)(this.accountNodeMapper, (0, fp_1.when)(this.query.isDatePeriodsColumnsType, this.assocAccountNodeDatePeriod), (0, fp_1.when)(this.query.isPreviousYearActive, this.previousYearAccountNodeCompose), (0, fp_1.when)(this.query.isPreviousPeriodActive, this.previousPeriodAccountNodeCompose))(account);
        };
        this.getAccountsNodesByTypes = (types) => {
            const accounts = this.repository.getAccountsByType(types);
            const accountsTree = (0, flat_to_nested_array_1.flatToNestedArray)(accounts, {
                id: 'id',
                parentId: 'parentAccountId',
            });
            return this.mapNodesDeep(accountsTree, this.accountNodeCompose);
        };
        this.accountsSchemaNodeMapper = (node) => {
            const children = this.getAccountsNodesByTypes(node.accountsTypes);
            const total = this.getTotalOfNodes(children);
            return {
                id: node.id,
                name: this.i18n.t(node.name),
                nodeType: ProfitLossSheet_types_1.ProfitLossNodeType.ACCOUNTS,
                total: this.getTotalAmountMeta(total),
                children,
            };
        };
        this.accountsSchemaNodeCompose = (node) => {
            return (0, function_1.flow)((aggregateNode) => this.accountsSchemaNodeMapper(aggregateNode), (0, fp_1.when)(this.query.isDatePeriodsColumnsType, this.assocAggregateDatePeriod), (0, fp_1.when)(this.query.isPreviousYearActive, this.previousYearAggregateNodeCompose), (0, fp_1.when)(this.query.isPreviousPeriodActive, this.previousPeriodAggregateNodeCompose))(node);
        };
        this.equationSchemaNodeParser = (accNodes) => (node) => {
            const tableNodes = this.getNodesTableForEvaluating('total.amount', accNodes);
            const total = this.evaluateEquation(node.equation, tableNodes);
            return {
                id: node.id,
                name: this.i18n.t(node.name),
                nodeType: ProfitLossSheet_types_1.ProfitLossNodeType.EQUATION,
                total: this.getTotalAmountMeta(total),
            };
        };
        this.equationSchemaNodeCompose = (accNodes) => (node) => {
            return (0, function_1.flow)(this.equationSchemaNodeParser(accNodes), (0, fp_1.when)(this.query.isDatePeriodsColumnsType, this.assocEquationNodeDatePeriod(accNodes, node.equation)), (0, fp_1.when)(this.query.isPreviousYearActive, this.previousYearEquationNodeCompose(accNodes, node.equation)), (0, fp_1.when)(this.query.isPreviousPeriodActive, this.previousPeriodEquationNodeCompose(accNodes, node.equation)))(node);
        };
        this.accountsSchemaNodeMap = (schemaNode) => {
            return (0, fp_1.when)(this.isNodeType(ProfitLossSheet_types_1.ProfitLossNodeType.ACCOUNTS), this.accountsSchemaNodeCompose)(schemaNode);
        };
        this.reportSchemaEquationNodeCompose = (node, key, parentValue, accNodes, _context) => {
            return (0, fp_1.when)(this.isNodeType(ProfitLossSheet_types_1.ProfitLossNodeType.EQUATION), this.equationSchemaNodeCompose(accNodes))(node);
        };
        this.reportSchemaAccountsNodesCompose = (schemaNodes) => {
            return this.mapNodesDeep(schemaNodes, this.accountsSchemaNodeMap);
        };
        this.reportSchemaEquationNodesCompose = (nodes) => {
            return this.mapAccNodesDeep(nodes, this.reportSchemaEquationNodeCompose);
        };
        this.sortAccountsNodes = (nodes) => {
            return (0, _utils_1.sortProfitLossSheetAccountsNodes)(nodes, this.query.query.columnSortBy, this.query.query.sortOrder);
        };
        this.reportData = () => {
            const schema = this.getSchema();
            return (0, function_1.flow)(this.reportSchemaAccountsNodesCompose, this.reportSchemaEquationNodesCompose, this.reportColumnsPerentageCompose, this.reportRowsPercentageCompose, this.sortAccountsNodes, this.reportFilterPlugin)(schema);
        };
        this.query = new ProfitLossSheetQuery_1.ProfitLossSheetQuery(query);
        this.repository = repository;
        this.baseCurrency = meta.baseCurrency;
        this.numberFormat = this.query.query.numberFormat;
        this.dateFormat = meta.dateFormat || Report_types_1.DEFAULT_REPORT_META.dateFormat;
        this.i18n = i18n;
    }
}
exports.default = ProfitLossSheet;
//# sourceMappingURL=ProfitLossSheet.js.map