"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BalanceSheetAggregators = void 0;
const function_1 = require("fp-ts/function");
const fp_1 = require("../../../../common/fp");
const BalanceSheet_types_1 = require("./BalanceSheet.types");
const BalanceSheetDatePeriods_1 = require("./BalanceSheetDatePeriods");
const BalanceSheetComparsionPreviousPeriod_1 = require("./BalanceSheetComparsionPreviousPeriod");
const BalanceSheetComparsionPreviousYear_1 = require("./BalanceSheetComparsionPreviousYear");
const BalanceSheetPercentage_1 = require("./BalanceSheetPercentage");
const BalanceSheetSchema_1 = require("./BalanceSheetSchema");
const BalanceSheetBase_1 = require("./BalanceSheetBase");
const FinancialSheetStructure_1 = require("../../common/FinancialSheetStructure");
const BalanceSheetAggregators = (Base) => class extends (0, function_1.flow)(BalanceSheetDatePeriods_1.BalanceSheetDatePeriods, BalanceSheetComparsionPreviousPeriod_1.BalanceSheetComparsionPreviousPeriod, BalanceSheetComparsionPreviousYear_1.BalanceSheetComparsionPreviousYear, BalanceSheetPercentage_1.BalanceSheetPercentage, BalanceSheetSchema_1.BalanceSheetSchema, FinancialSheetStructure_1.FinancialSheetStructure, BalanceSheetBase_1.BalanceSheetBase)(Base) {
    constructor() {
        super(...arguments);
        this.aggregateNodeTotalMapper = (node) => {
            return (0, function_1.flow)((0, fp_1.when)(this.query.isDatePeriodsColumnsType, this.assocAggregateNodeDatePeriods), (0, fp_1.when)(this.query.isPreviousPeriodActive, this.previousPeriodAggregateNodeComposer), (0, fp_1.when)(this.query.isPreviousYearActive, this.previousYearAggregateNodeComposer))(node);
        };
        this.reportSchemaAggregateNodeMapper = (node) => {
            const total = this.getTotalOfNodes(node.children);
            return {
                name: this.i18n.t(node.name),
                id: node.id,
                nodeType: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_TYPE.AGGREGATE,
                type: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_TYPE.AGGREGATE,
                total: this.getTotalAmountMeta(total),
                children: node.children,
            };
        };
        this.schemaAggregateNodeCompose = (node) => {
            return (0, function_1.flow)(this.reportSchemaAggregateNodeMapper, this.aggregateNodeTotalMapper)(node);
        };
        this.reportAggregateSchemaParser = (node) => {
            return (0, function_1.flow)((0, fp_1.when)(this.isSchemaNodeType(BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_TYPE.ACCOUNTS), this.schemaAggregateNodeCompose), (0, fp_1.when)(this.isSchemaNodeType(BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_TYPE.AGGREGATE), this.schemaAggregateNodeCompose))(node);
        };
        this.aggregatesSchemaParser = (nodes) => {
            return this.mapNodesDeepReverse(nodes, this.reportAggregateSchemaParser);
        };
    }
};
exports.BalanceSheetAggregators = BalanceSheetAggregators;
//# sourceMappingURL=BalanceSheetAggregators.js.map