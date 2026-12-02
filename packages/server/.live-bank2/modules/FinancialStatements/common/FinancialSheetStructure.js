"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FinancialSheetStructure = void 0;
const lodash_1 = require("lodash");
const deepdash_1 = require("../../../utils/deepdash");
const FinancialSheetStructure = (Base) => class FinancialSheetStructure extends Base {
    constructor() {
        super(...arguments);
        this.mapNodesDeepReverse = (nodes, callback) => {
            return (0, deepdash_1.mapValuesDeepReverse)(nodes, callback, {
                childrenPath: 'children',
                pathFormat: 'array',
            });
        };
        this.mapNodesDeep = (nodes, callback) => {
            return (0, deepdash_1.mapValuesDeep)(nodes, callback, {
                childrenPath: 'children',
                pathFormat: 'array',
            });
        };
        this.mapNodes = (nodes, callback) => {
            return (0, deepdash_1.mapValues)(nodes, callback, {
                childrenPath: 'children',
                pathFormat: 'array',
            });
        };
        this.filterNodesDeep2 = (predicate, nodes) => {
            return (0, deepdash_1.filterNodesDeep)(predicate, nodes);
        };
        this.filterNodesDeep = (nodes, callback) => {
            return (0, deepdash_1.filterDeep)(nodes, callback, {
                childrenPath: 'children',
                pathFormat: 'array',
            });
        };
        this.findNodeDeep = (nodes, callback) => {
            return (0, deepdash_1.findValueDeep)(nodes, callback, {
                childrenPath: 'children',
                pathFormat: 'array',
            });
        };
        this.mapAccNodesDeep = (nodes, callback) => {
            return (0, deepdash_1.reduceDeep)(nodes, (acc, value, key, parentValue, context) => {
                (0, lodash_1.set)(acc, context.path, callback(value, key, parentValue, acc, context));
                return acc;
            }, [], {
                childrenPath: 'children',
                pathFormat: 'array',
            });
        };
        this.reduceNodesDeep = (nodes, iteratee, accumulator) => {
            return (0, deepdash_1.reduceDeep)(nodes, iteratee, accumulator, {
                childrenPath: 'children',
                pathFormat: 'array',
            });
        };
        this.getTotalOfChildrenNodes = (node) => {
            return this.getTotalOfNodes(node.children);
        };
        this.getTotalOfNodes = (nodes) => {
            return (0, lodash_1.sumBy)(nodes, 'total.amount');
        };
    }
};
exports.FinancialSheetStructure = FinancialSheetStructure;
//# sourceMappingURL=FinancialSheetStructure.js.map