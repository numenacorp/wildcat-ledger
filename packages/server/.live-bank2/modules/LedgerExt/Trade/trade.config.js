"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CREDIT_BALANCE_METHOD = exports.creditsOf = exports.CREDIT_NOTES = exports.VENDOR_CREDITS = exports.INVOICES = exports.BILLS = void 0;
const LedgerExt_constants_1 = require("../LedgerExt.constants");
const trade_constants_1 = require("./trade.constants");
exports.BILLS = {
    side: trade_constants_1.TradeSide.Payable,
    documentKind: LedgerExt_constants_1.ExtRecordKind.Bill,
    lineKind: LedgerExt_constants_1.ExtRecordKind.BillEntry,
    paymentKind: LedgerExt_constants_1.ExtRecordKind.BillPayment,
    partyKind: LedgerExt_constants_1.ExtRecordKind.Vendor,
    documentReference: 'Bill',
    paymentReference: 'BillPayment',
    nouns: {
        document: 'bill',
        payment: 'bill payment',
        party: 'vendor',
        settlements: 'payments',
    },
    idKeys: {
        document: 'billId',
        documents: 'billIds',
        payment: 'paymentId',
        party: 'vendorId',
    },
    errors: {
        documentNotFound: trade_constants_1.TRADE_ERRORS.BILL_NOT_FOUND,
        paymentNotFound: trade_constants_1.TRADE_ERRORS.BILL_PAYMENT_NOT_FOUND,
        partyNotFound: trade_constants_1.TRADE_ERRORS.VENDOR_NOT_FOUND,
        partyRequired: trade_constants_1.TRADE_ERRORS.VENDOR_REQUIRED,
        editHasSettlements: trade_constants_1.TRADE_ERRORS.BILL_EDIT_HAS_PAYMENTS,
        allocationExceedsBalance: trade_constants_1.TRADE_ERRORS.BILL_ALLOCATION_EXCEEDS_BALANCE,
        hasPayments: trade_constants_1.TRADE_ERRORS.BILL_HAS_PAYMENTS,
        voided: trade_constants_1.TRADE_ERRORS.BILL_VOIDED,
        paymentDocumentNotFound: trade_constants_1.TRADE_ERRORS.PAYMENT_BILL_NOT_FOUND,
        paymentAmountBelowAllocations: trade_constants_1.TRADE_ERRORS.PAYMENT_AMOUNT_BELOW_ALLOCATIONS,
        amountNegative: trade_constants_1.TRADE_ERRORS.BILL_AMOUNT_NEGATIVE,
    },
    partyMadeOnSight: true,
    credit: false,
    negativeTotalBecomes: () => exports.VENDOR_CREDITS,
    deletedPaymentStillAnswers: true,
    numbered: false,
    paymentNamesParty: false,
};
exports.INVOICES = {
    side: trade_constants_1.TradeSide.Receivable,
    documentKind: LedgerExt_constants_1.ExtRecordKind.SaleInvoice,
    lineKind: LedgerExt_constants_1.ExtRecordKind.SaleInvoiceEntry,
    paymentKind: LedgerExt_constants_1.ExtRecordKind.PaymentReceived,
    partyKind: LedgerExt_constants_1.ExtRecordKind.Customer,
    documentReference: 'SaleInvoice',
    paymentReference: 'PaymentReceive',
    nouns: {
        document: 'invoice',
        payment: 'invoice payment',
        party: 'customer',
        settlements: 'payments',
    },
    idKeys: {
        document: 'invoiceId',
        documents: 'invoiceIds',
        payment: 'paymentId',
        party: 'customerId',
    },
    errors: {
        documentNotFound: trade_constants_1.TRADE_ERRORS.INVOICE_NOT_FOUND,
        paymentNotFound: trade_constants_1.TRADE_ERRORS.INVOICE_PAYMENT_NOT_FOUND,
        partyNotFound: trade_constants_1.TRADE_ERRORS.CUSTOMER_NOT_FOUND,
        partyRequired: trade_constants_1.TRADE_ERRORS.CUSTOMER_REQUIRED,
        editHasSettlements: trade_constants_1.TRADE_ERRORS.INVOICE_EDIT_HAS_PAYMENTS,
        allocationExceedsBalance: trade_constants_1.TRADE_ERRORS.INVOICE_ALLOCATION_EXCEEDS_BALANCE,
        hasPayments: trade_constants_1.TRADE_ERRORS.INVOICE_HAS_PAYMENTS,
        voided: trade_constants_1.TRADE_ERRORS.INVOICE_VOIDED,
        paymentDocumentNotFound: trade_constants_1.TRADE_ERRORS.PAYMENT_INVOICE_NOT_FOUND,
        paymentAmountBelowAllocations: trade_constants_1.TRADE_ERRORS.PAYMENT_AMOUNT_BELOW_ALLOCATIONS,
        amountNegative: trade_constants_1.TRADE_ERRORS.INVOICE_AMOUNT_NEGATIVE,
    },
    partyMadeOnSight: false,
    credit: false,
    deletedPaymentStillAnswers: false,
    numbered: true,
    numberPrefix: 'INV-',
    numberSequence: 'trade_document_number',
    paymentNamesParty: true,
};
exports.VENDOR_CREDITS = {
    ...exports.BILLS,
    documentKind: LedgerExt_constants_1.ExtRecordKind.VendorCredit,
    lineKind: LedgerExt_constants_1.ExtRecordKind.VendorCreditEntry,
    documentReference: 'VendorCredit',
    nouns: {
        ...exports.BILLS.nouns,
        document: 'vendor credit',
        settlements: 'applications',
    },
    idKeys: { ...exports.BILLS.idKeys, document: 'vendorCreditId' },
    errors: {
        ...exports.BILLS.errors,
        documentNotFound: trade_constants_1.TRADE_ERRORS.VENDOR_CREDIT_NOT_FOUND,
        editHasSettlements: trade_constants_1.TRADE_ERRORS.VENDOR_CREDIT_EDIT_HAS_APPLICATIONS,
        hasPayments: trade_constants_1.TRADE_ERRORS.VENDOR_CREDIT_HAS_APPLICATIONS,
        voided: trade_constants_1.TRADE_ERRORS.VENDOR_CREDIT_VOIDED,
        amountNegative: trade_constants_1.TRADE_ERRORS.VENDOR_CREDIT_AMOUNT_NEGATIVE,
    },
    credit: true,
    appliesTo: exports.BILLS,
    negativeTotalBecomes: undefined,
};
exports.CREDIT_NOTES = {
    ...exports.INVOICES,
    documentKind: LedgerExt_constants_1.ExtRecordKind.CreditNote,
    lineKind: LedgerExt_constants_1.ExtRecordKind.CreditNoteEntry,
    documentReference: 'CreditNote',
    nouns: {
        ...exports.INVOICES.nouns,
        document: 'credit note',
        settlements: 'applications',
    },
    idKeys: { ...exports.INVOICES.idKeys, document: 'creditNoteId' },
    errors: {
        ...exports.INVOICES.errors,
        documentNotFound: trade_constants_1.TRADE_ERRORS.CREDIT_NOTE_NOT_FOUND,
        editHasSettlements: trade_constants_1.TRADE_ERRORS.CREDIT_NOTE_EDIT_HAS_APPLICATIONS,
        hasPayments: trade_constants_1.TRADE_ERRORS.CREDIT_NOTE_HAS_APPLICATIONS,
        voided: trade_constants_1.TRADE_ERRORS.CREDIT_NOTE_VOIDED,
        amountNegative: trade_constants_1.TRADE_ERRORS.CREDIT_NOTE_AMOUNT_NEGATIVE,
    },
    credit: true,
    appliesTo: exports.INVOICES,
    numberPrefix: 'CN-',
    numberSequence: 'credit_note_number',
};
const creditsOf = (config) => config.side === trade_constants_1.TradeSide.Payable ? exports.VENDOR_CREDITS : exports.CREDIT_NOTES;
exports.creditsOf = creditsOf;
exports.CREDIT_BALANCE_METHOD = 'CREDIT_BALANCE';
//# sourceMappingURL=trade.config.js.map