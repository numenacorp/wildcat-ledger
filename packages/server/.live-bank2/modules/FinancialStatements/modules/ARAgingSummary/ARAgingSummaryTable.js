"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ARAgingSummaryTable = void 0;
const AgingSummaryTable_1 = require("../AgingSummary/AgingSummaryTable");
class ARAgingSummaryTable extends AgingSummaryTable_1.AgingSummaryTable {
    constructor(data, query, i18n) {
        super(data, query, i18n);
    }
    get contactsRows() {
        return this.contactsNodes(this.report.customers);
    }
    get contactNameNodeAccessor() {
        return { key: 'customer_name', accessor: 'customerName' };
    }
}
exports.ARAgingSummaryTable = ARAgingSummaryTable;
//# sourceMappingURL=ARAgingSummaryTable.js.map