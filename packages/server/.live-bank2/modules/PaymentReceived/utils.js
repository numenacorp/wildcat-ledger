"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.transformPaymentReceivedToMailDataArgs = exports.transformPaymentReceivedToPdfTemplate = void 0;
const address_text_format_1 = require("../../utils/address-text-format");
const transformPaymentReceivedToPdfTemplate = (payment) => {
    return {
        total: payment.formattedAmount,
        subtotal: payment.subtotalFormatted,
        paymentReceivedNumebr: payment.paymentReceiveNo,
        paymentReceivedDate: payment.formattedPaymentDate,
        customerName: payment.customer.displayName,
        lines: payment.entries.map((entry) => ({
            invoiceNumber: entry.invoice.invoiceNo,
            invoiceAmount: entry.invoice.totalFormatted,
            paidAmount: entry.paymentAmountFormatted,
        })),
        customerAddress: (0, address_text_format_1.contactAddressTextFormat)(payment.customer),
    };
};
exports.transformPaymentReceivedToPdfTemplate = transformPaymentReceivedToPdfTemplate;
const transformPaymentReceivedToMailDataArgs = (payment) => {
    return {
        'Customer Name': payment.customer.displayName,
        'Payment Number': payment.paymentReceiveNo,
        'Payment Date': payment.formattedPaymentDate,
        'Payment Amount': payment.formattedAmount,
    };
};
exports.transformPaymentReceivedToMailDataArgs = transformPaymentReceivedToMailDataArgs;
//# sourceMappingURL=utils.js.map