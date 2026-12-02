"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FinancialFilter = void 0;
const lodash_1 = require("lodash");
const FinancialFilter = (Base) => class extends Base {
    constructor() {
        super(...arguments);
        this.isNodeHasChildren = (node) => !(0, lodash_1.isEmpty)(node.children);
        this.isNodeNoneZero = (node) => {
            return node.total.amount !== 0;
        };
    }
};
exports.FinancialFilter = FinancialFilter;
//# sourceMappingURL=FinancialFilter.js.map