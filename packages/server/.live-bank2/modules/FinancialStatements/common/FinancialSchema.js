"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FinancialSchema = void 0;
const FinancialSheetStructure_1 = require("./FinancialSheetStructure");
const FinancialSchema = (Base) => class FinancialSchema extends (0, FinancialSheetStructure_1.FinancialSheetStructure)(Base) {
    constructor() {
        super(...arguments);
        this.getSchemaNodeById = (id) => {
            const schema = this.getSchema();
            return this.findNodeDeep(schema, (node) => node.id === id);
        };
    }
    getSchema() {
        return [];
    }
};
exports.FinancialSchema = FinancialSchema;
//# sourceMappingURL=FinancialSchema.js.map