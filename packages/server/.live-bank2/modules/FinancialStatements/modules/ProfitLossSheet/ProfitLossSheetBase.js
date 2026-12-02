"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfitLossSheetBase = void 0;
const constants_1 = require("./constants");
const ProfitLossSheetBase = (Base) => class extends Base {
    constructor() {
        super(...arguments);
        this.isNodeType = (type) => (node) => {
            return node.nodeType === type;
        };
        this.isNodeTypeIn = (types, node) => {
            return types.indexOf(node.nodeType) !== -1;
        };
        this.findNodeById = (id, nodes) => {
            return this.findNodeDeep(nodes, (node) => node.id === id);
        };
        this.isNodeTotal = (node) => {
            return this.isNodeTypeIn(constants_1.TOTAL_NODE_TYPES, node);
        };
    }
};
exports.ProfitLossSheetBase = ProfitLossSheetBase;
//# sourceMappingURL=ProfitLossSheetBase.js.map