"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FinancialTable = void 0;
const function_1 = require("fp-ts/function");
const lodash_1 = require("lodash");
const increment_1 = require("../../../utils/increment");
const fp_1 = require("../../../common/fp");
const FinancialSheetStructure_1 = require("./FinancialSheetStructure");
var IROW_TYPE;
(function (IROW_TYPE) {
    IROW_TYPE["TOTAL"] = "TOTAL";
})(IROW_TYPE || (IROW_TYPE = {}));
const FinancialTable = (Base) => class extends (0, function_1.flow)(FinancialSheetStructure_1.FinancialSheetStructure)(Base) {
    constructor() {
        super(...arguments);
        this.tableColumnsCellIndexing = (columns) => {
            const cellIndex = (0, increment_1.increment)(-1);
            return this.mapNodesDeep(columns, (column) => {
                return (0, lodash_1.isEmpty)(column.children)
                    ? (0, fp_1.assoc)('cellIndex', cellIndex(), column)
                    : column;
            });
        };
        this.addTotalRow = (node) => {
            const clonedNode = (0, lodash_1.clone)(node);
            if (clonedNode.children) {
                const cells = (0, lodash_1.cloneDeep)(node.cells);
                cells[0].value = this.i18n.t('financial_sheet.total_row', {
                    args: {
                        value: cells[0].value,
                    },
                });
                clonedNode.children.push({
                    ...(0, lodash_1.omit)(clonedNode, 'children'),
                    cells,
                    rowTypes: [IROW_TYPE.TOTAL],
                });
            }
            return clonedNode;
        };
        this.addTotalRows = (nodes) => {
            return this.mapNodesDeep(nodes, this.addTotalRow);
        };
    }
};
exports.FinancialTable = FinancialTable;
//# sourceMappingURL=FinancialTable.js.map