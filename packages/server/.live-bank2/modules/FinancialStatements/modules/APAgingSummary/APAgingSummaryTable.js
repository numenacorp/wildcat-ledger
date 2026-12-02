"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.APAgingSummaryTable = void 0;
const AgingSummaryTable_1 = require("../AgingSummary/AgingSummaryTable");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
class APAgingSummaryTable extends AgingSummaryTable_1.AgingSummaryTable {
    constructor(data, query, i18n) {
        super(data, query, i18n);
        this.contactNameTableColumn = () => {
            return {
                label: this.i18n.t('aging_summary.vendor_name'),
                key: tableColumnKeys_1.AGING_SUMMARY_COLUMN_KEYS.VENDOR_NAME,
            };
        };
    }
    get contactsRows() {
        return this.contactsNodes(this.report.vendors);
    }
    get contactNameNodeAccessor() {
        return {
            key: tableColumnKeys_1.AGING_SUMMARY_COLUMN_KEYS.VENDOR_NAME,
            accessor: 'vendorName',
        };
    }
}
exports.APAgingSummaryTable = APAgingSummaryTable;
//# sourceMappingURL=APAgingSummaryTable.js.map