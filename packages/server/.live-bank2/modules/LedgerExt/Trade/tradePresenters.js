"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.presentPayment = exports.presentDocument = exports.presentCreditNote = exports.presentVendorCredit = exports.presentInvoice = exports.presentInvoicePayment = exports.presentBill = exports.presentBillPayment = exports.presentApplication = void 0;
const trade_constants_1 = require("./trade.constants");
const presentApplication = (application) => {
    const { sourceKind, sourceId, documentId, ...rest } = application;
    const payable = sourceKind === 'bill_payment' || sourceKind === 'vendor_credit';
    const from = {
        bill_payment: 'billPaymentId',
        payment_received: 'invoicePaymentId',
        vendor_credit: 'vendorCreditId',
        credit_note: 'creditNoteId',
    }[sourceKind];
    return {
        ...rest,
        [from]: sourceId,
        [payable ? 'billId' : 'invoiceId']: documentId,
    };
};
exports.presentApplication = presentApplication;
const presentBillPayment = (payment) => {
    const { party, redemptionAccount: _redemption, allocations, applications, ...rest } = payment;
    return {
        ...rest,
        vendorId: party?.id ?? null,
        applications: applications.map(exports.presentApplication),
        allocations: allocations.map(({ documentId, ...allocation }) => ({
            id: allocation.id,
            billId: documentId,
            amount: allocation.amount,
        })),
    };
};
exports.presentBillPayment = presentBillPayment;
const presentBill = (bill) => {
    const { party, number: _number, payments, applications, ...rest } = bill;
    return {
        ...rest,
        vendor: party,
        applications: applications.map(exports.presentApplication),
        payments: payments.map((allocation) => ({
            ...allocation,
            payment: (0, exports.presentBillPayment)(allocation.payment),
        })),
    };
};
exports.presentBill = presentBill;
const presentInvoicePayment = (payment) => {
    const { party, allocations, applications, account, redemptionAccount, ...rest } = payment;
    return {
        ...rest,
        applications: applications.map(exports.presentApplication),
        customerId: party?.id ?? null,
        customer: party,
        accountId: account?.id ?? null,
        account,
        redemptionAccountId: redemptionAccount?.id ?? null,
        redemptionAccount,
        allocations: allocations.map(({ documentId, ...allocation }) => documentId === null
            ? {
                id: allocation.id,
                invoiceId: null,
                accountId: allocation.accountId,
                amount: allocation.amount,
                memo: allocation.memo,
            }
            : {
                id: allocation.id,
                invoiceId: documentId,
                amount: allocation.amount,
            }),
    };
};
exports.presentInvoicePayment = presentInvoicePayment;
const presentInvoice = (invoice) => {
    const { party, number, payments, applications, ...rest } = invoice;
    return {
        ...rest,
        invoiceNumber: number,
        customer: party,
        applications: applications.map(exports.presentApplication),
        payments: payments.map((allocation) => ({
            ...allocation,
            payment: (0, exports.presentInvoicePayment)(allocation.payment),
        })),
    };
};
exports.presentInvoice = presentInvoice;
const presentCredit = (credit) => {
    const { party: _party, number: _number, payments: _payments, paidOn: _paidOn, balance, status, applications, ...rest } = credit;
    return {
        ...rest,
        status: trade_constants_1.CREDIT_STATUSES[status],
        unapplied: balance,
        applications: applications.map(exports.presentApplication),
    };
};
const presentVendorCredit = (credit) => ({
    ...presentCredit(credit),
    vendor: credit.party,
});
exports.presentVendorCredit = presentVendorCredit;
const presentCreditNote = (credit) => ({
    ...presentCredit(credit),
    creditNoteNumber: credit.number,
    customer: credit.party,
});
exports.presentCreditNote = presentCreditNote;
const presentDocument = (config, document) => !document
    ? null
    : document.kind === 'vendor_credit'
        ? (0, exports.presentVendorCredit)(document)
        : document.kind === 'credit_note'
            ? (0, exports.presentCreditNote)(document)
            : config.side === trade_constants_1.TradeSide.Payable
                ? (0, exports.presentBill)(document)
                : (0, exports.presentInvoice)(document);
exports.presentDocument = presentDocument;
const presentPayment = (config, payment) => !payment
    ? null
    : config.side === trade_constants_1.TradeSide.Payable
        ? (0, exports.presentBillPayment)(payment)
        : (0, exports.presentInvoicePayment)(payment);
exports.presentPayment = presentPayment;
//# sourceMappingURL=tradePresenters.js.map