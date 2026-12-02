"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FinancialHorizTotals = void 0;
const A = require("fp-ts/Array");
const lodash_1 = require("lodash");
const fp_1 = require("../../../common/fp");
const FinancialHorizTotals = (Base) => class FinancialHorizTotals extends Base {
    constructor() {
        super(...arguments);
        this.assocNodePercentage = (assocPath, parentTotal, node) => {
            const percentage = this.getPercentageBasis(parentTotal, node.total.amount);
            return (0, fp_1.assoc)(assocPath, this.getPercentageAmountMeta(percentage), node);
        };
        this.assocPercentageHorizTotal = (assocPercentagePath, parentNode, horTotalNode, index) => {
            const parentTotal = (0, lodash_1.get)(parentNode, `horizontalTotals[${index}].total.amount`, 0);
            return this.assocNodePercentage(assocPercentagePath, parentTotal, horTotalNode);
        };
        this.assocPercentageHorizTotals = (assocPercentagePath, parentNode, node) => {
            return A.mapWithIndex((index, horTotalNode) => this.assocPercentageHorizTotal(assocPercentagePath, parentNode, horTotalNode, index))(node.horizontalTotals);
        };
        this.assocRowPercentageHorizTotal = (assocPercentagePath, node, horizTotalNode) => {
            return this.assocNodePercentage(assocPercentagePath, node.total.amount, horizTotalNode);
        };
        this.assocHorizontalPercentageTotals = (assocPercentagePath, node) => {
            return A.map((horTotalNode) => this.assocRowPercentageHorizTotal(assocPercentagePath, node, horTotalNode))(node.horizontalTotals);
        };
        this.isNodeHasHorizTotals = (node) => {
            return !(0, lodash_1.isEmpty)(node.horizontalTotals);
        };
    }
};
exports.FinancialHorizTotals = FinancialHorizTotals;
//# sourceMappingURL=FinancialHorizTotals.js.map