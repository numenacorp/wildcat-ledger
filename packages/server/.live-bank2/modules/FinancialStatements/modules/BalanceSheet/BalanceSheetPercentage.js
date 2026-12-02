"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BalanceSheetPercentage = void 0;
const function_1 = require("fp-ts/function");
const A = require("fp-ts/Array");
const lodash_1 = require("lodash");
const fp_1 = require("../../../../common/fp");
const BalanceSheetPercentage = (Base) => class extends Base {
    constructor() {
        super(...arguments);
        this.assocReportNodeColumnPercentage = (parentTotal) => (node) => {
            const percentage = this.getPercentageBasis(parentTotal, node.total.amount);
            return (0, fp_1.assoc)('percentageColumn', this.getPercentageAmountMeta(percentage), node);
        };
        this.assocReportNodeRowPercentage = (parentTotal) => (node) => {
            const percenatage = this.getPercentageBasis(parentTotal, node.total.amount);
            return (0, fp_1.assoc)('percentageRow', this.getPercentageAmountMeta(percenatage), node);
        };
        this.assocRowPercentageHorizTotals = (parentTotal) => (node) => {
            const assocRowPercen = this.assocReportNodeRowPercentage(parentTotal);
            const horTotals = A.map(assocRowPercen)(node.horizontalTotals);
            return (0, fp_1.assoc)('horizontalTotals', horTotals, node);
        };
        this.assocColumnPercentageHorizTotal = (parentNode) => (horTotalNode, index) => {
            const parentTotal = (0, lodash_1.get)(parentNode, `horizontalTotals[${index}].total.amount`, 0);
            return this.assocReportNodeColumnPercentage(parentTotal)(horTotalNode);
        };
        this.assocColumnPercentageHorizTotals = (parentNode) => (node) => {
            const assocColPerc = this.assocColumnPercentageHorizTotal(parentNode);
            const horTotals = A.mapWithIndex((index, totalNode) => assocColPerc(totalNode, index))(node.horizontalTotals);
            return (0, fp_1.assoc)('horizontalTotals', horTotals, node);
        };
        this.reportNodeColumnPercentageComposer = (parentNode) => (node) => {
            const parentTotal = parentNode.total.amount;
            return (0, function_1.flow)(this.assocReportNodeColumnPercentage(parentTotal), (0, fp_1.when)(this.isNodeHasHorizoTotals, this.assocColumnPercentageHorizTotals(parentNode)))(node);
        };
        this.reportNodeRowPercentageComposer = (node) => {
            const total = node.total.amount;
            return (0, function_1.flow)(this.assocReportNodeRowPercentage(total), (0, fp_1.when)(this.isNodeHasHorizoTotals, this.assocRowPercentageHorizTotals(total)))(node);
        };
        this.assocNodeColumnPercentageChildren = (node) => {
            const children = this.mapNodesDeep(node.children, this.reportNodeColumnPercentageComposer(node));
            return (0, fp_1.assoc)('children', children, node);
        };
        this.reportNodeColumnPercentageDeepMap = (node) => {
            const parentTotal = node.total.amount;
            const parentNode = node;
            return (0, function_1.flow)(this.assocNodeColumnPercentageChildren, this.assocReportNodeColumnPercentage(parentTotal), (0, fp_1.when)(this.isNodeHasHorizoTotals, this.assocColumnPercentageHorizTotals(parentNode)))(node);
        };
        this.reportColumnsPercentageMapper = (nodes) => {
            return A.map(this.reportNodeColumnPercentageDeepMap)(nodes);
        };
        this.reportRowsPercentageMapper = (nodes) => {
            return this.mapNodesDeep(nodes, this.reportNodeRowPercentageComposer);
        };
        this.reportPercentageCompose = (nodes) => {
            return (0, function_1.flow)((0, fp_1.when)(this.query.isRowsPercentageActive, this.reportRowsPercentageMapper), (0, fp_1.when)(this.query.isColumnsPercentageActive, this.reportColumnsPercentageMapper))(nodes);
        };
        this.isNodeHasHorizoTotals = (node) => {
            return !(0, lodash_1.isEmpty)(node.horizontalTotals) && !(0, lodash_1.isNil)(node.horizontalTotals);
        };
    }
};
exports.BalanceSheetPercentage = BalanceSheetPercentage;
//# sourceMappingURL=BalanceSheetPercentage.js.map