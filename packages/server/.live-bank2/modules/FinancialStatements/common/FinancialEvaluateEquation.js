"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FinancialEvaluateEquation = void 0;
const mathjs = require("mathjs");
const function_1 = require("fp-ts/function");
const lodash_1 = require("lodash");
const FinancialSheetStructure_1 = require("./FinancialSheetStructure");
const FinancialEvaluateEquation = (Base) => class FinancialEvaluateEquation extends (0, function_1.flow)(FinancialSheetStructure_1.FinancialSheetStructure)(Base) {
    constructor() {
        super(...arguments);
        this.evaluateEquation = (equation, scope) => {
            return mathjs.evaluate(equation, scope);
        };
        this.transformNodesToMap = (nodes) => {
            return this.mapAccNodesDeep(nodes, (node, key, parentValue, acc, _context) => {
                if (node.id) {
                    acc[`${node.id}`] = (0, lodash_1.omit)(node, ['children']);
                }
                return acc;
            });
        };
        this.mapNodesToTotal = (path, nodesById) => {
            return (0, lodash_1.mapValues)(nodesById, (node) => (0, lodash_1.get)(node, path, 0));
        };
        this.getNodesTableForEvaluating = (path = 'total.amount', nodes) => {
            return this.mapNodesToTotal(path, this.transformNodesToMap(nodes));
        };
    }
};
exports.FinancialEvaluateEquation = FinancialEvaluateEquation;
//# sourceMappingURL=FinancialEvaluateEquation.js.map