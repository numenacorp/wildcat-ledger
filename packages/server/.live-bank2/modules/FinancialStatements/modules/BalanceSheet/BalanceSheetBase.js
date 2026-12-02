"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BalanceSheetBase = void 0;
const BalanceSheetBase = (Base) => class BalanceSheetBase extends Base {
    constructor() {
        super(...arguments);
        this.isSchemaNodeType = (type) => (node) => {
            return node.type === type;
        };
        this.isNodeType = (type) => (node) => {
            return node.nodeType === type;
        };
        this.isDisplayColumnsBy = (displayColumnsBy) => {
            return this.query.displayColumnsType === displayColumnsBy;
        };
    }
};
exports.BalanceSheetBase = BalanceSheetBase;
//# sourceMappingURL=BalanceSheetBase.js.map