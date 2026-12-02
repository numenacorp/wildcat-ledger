"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LINE_TYPES = exports.LINKS_MAX_TRACKING = exports.LINKS_MAX_LINES = exports.CATEGORY_MAX_OPTIONS = exports.TRACKING_ERRORS = void 0;
const LedgerExt_constants_1 = require("../LedgerExt.constants");
const trade_config_1 = require("../Trade/trade.config");
exports.TRACKING_ERRORS = {
    CATEGORY_NOT_FOUND: 'tracking_category_not_found',
    OPTION_NOT_FOUND: 'tracking_option_not_found',
    UNKNOWN_CATEGORY: 'TRACKING_CATEGORY_NOT_FOUND',
    UNKNOWN_OPTION: 'TRACKING_OPTION_NOT_FOUND',
    OPTION_ARCHIVED: 'TRACKING_OPTION_ARCHIVED',
    LINE_NOT_FOUND: 'line_not_found',
    LINK_NOT_FOUND: 'tracking_link_not_found',
};
exports.CATEGORY_MAX_OPTIONS = 1000;
exports.LINKS_MAX_LINES = 1000;
exports.LINKS_MAX_TRACKING = 50;
exports.LINE_TYPES = {
    journal_line: { kind: LedgerExt_constants_1.ExtRecordKind.ManualJournalEntry, config: null },
    bill_line: { kind: LedgerExt_constants_1.ExtRecordKind.BillEntry, config: trade_config_1.BILLS },
    invoice_line: { kind: LedgerExt_constants_1.ExtRecordKind.SaleInvoiceEntry, config: trade_config_1.INVOICES },
    vendor_credit_line: {
        kind: LedgerExt_constants_1.ExtRecordKind.VendorCreditEntry,
        config: trade_config_1.VENDOR_CREDITS,
    },
    credit_note_line: {
        kind: LedgerExt_constants_1.ExtRecordKind.CreditNoteEntry,
        config: trade_config_1.CREDIT_NOTES,
    },
};
//# sourceMappingURL=tracking.constants.js.map