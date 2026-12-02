"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.METADATA_MAX_BYTES = exports.EXTERNAL_ID_MAX_LENGTH = exports.ERRORS = exports.ExtRecordKind = void 0;
var ExtRecordKind;
(function (ExtRecordKind) {
    ExtRecordKind["Account"] = "account";
    ExtRecordKind["ManualJournal"] = "manual_journal";
    ExtRecordKind["ManualJournalEntry"] = "manual_journal_entry";
    ExtRecordKind["Bill"] = "bill";
    ExtRecordKind["BillEntry"] = "bill_entry";
    ExtRecordKind["BillPayment"] = "bill_payment";
    ExtRecordKind["SaleInvoice"] = "sale_invoice";
    ExtRecordKind["SaleInvoiceEntry"] = "sale_invoice_entry";
    ExtRecordKind["PaymentReceived"] = "payment_received";
    ExtRecordKind["VendorCredit"] = "vendor_credit";
    ExtRecordKind["VendorCreditEntry"] = "vendor_credit_entry";
    ExtRecordKind["CreditNote"] = "credit_note";
    ExtRecordKind["CreditNoteEntry"] = "credit_note_entry";
    ExtRecordKind["CreditApplication"] = "credit_application";
    ExtRecordKind["Vendor"] = "vendor";
    ExtRecordKind["Customer"] = "customer";
    ExtRecordKind["TrackingCategory"] = "tracking_category";
    ExtRecordKind["TrackingCategoryOption"] = "tracking_category_option";
    ExtRecordKind["FixedAsset"] = "fixed_asset";
    ExtRecordKind["FixedAssetValueUpdate"] = "fixed_asset_value_update";
    ExtRecordKind["OpeningBalance"] = "opening_balance";
    ExtRecordKind["Loan"] = "loan";
    ExtRecordKind["Lock"] = "lock";
    ExtRecordKind["LockException"] = "lock_exception";
})(ExtRecordKind || (exports.ExtRecordKind = ExtRecordKind = {}));
exports.ERRORS = {
    EXTERNAL_ID_IN_USE: 'EXTERNAL_ID_IN_USE',
    EXTERNAL_ID_FIXED: 'EXTERNAL_ID_FIXED',
    METADATA_NOT_SERIALIZABLE: 'METADATA_NOT_SERIALIZABLE',
    INVALID_TIMESTAMP: 'INVALID_TIMESTAMP',
    DATE_NOT_PLAIN: 'DATE_NOT_PLAIN',
};
exports.EXTERNAL_ID_MAX_LENGTH = 255;
exports.METADATA_MAX_BYTES = 64 * 1024;
//# sourceMappingURL=LedgerExt.constants.js.map