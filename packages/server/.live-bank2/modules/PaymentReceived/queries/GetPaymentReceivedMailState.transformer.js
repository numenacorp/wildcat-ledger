"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetPaymentReceivedEntryMailState = exports.GetPaymentReceivedMailStateTransformer = void 0;
const PaymentReceivedTransformer_1 = require("./PaymentReceivedTransformer");
const PaymentReceivedEntryTransformer_1 = require("./PaymentReceivedEntryTransformer");
class GetPaymentReceivedMailStateTransformer extends PaymentReceivedTransformer_1.PaymentReceiveTransfromer {
    constructor() {
        super(...arguments);
        this.excludeAttributes = () => {
            return ['*'];
        };
        this.includeAttributes = () => {
            return [
                'paymentDate',
                'paymentDateFormatted',
                'paymentAmount',
                'paymentAmountFormatted',
                'total',
                'totalFormatted',
                'subtotal',
                'subtotalFormatted',
                'paymentNumber',
                'entries',
                'companyName',
                'companyLogoUri',
                'primaryColor',
                'customerName',
            ];
        };
        this.customerName = (payment) => {
            return payment.customer.displayName;
        };
        this.companyName = () => {
            return this.context.organization.name;
        };
        this.companyLogoUri = (payment) => {
            return payment.pdfTemplate?.companyLogoUri;
        };
        this.primaryColor = (payment) => {
            return payment.pdfTemplate?.attributes?.primaryColor;
        };
        this.paymentDateFormatted = (payment) => {
            return this.formatDate(payment.paymentDate);
        };
        this.total = (payment) => {
            return this.formatNumber(payment.amount, {
                money: false,
            });
        };
        this.totalFormatted = (payment) => {
            return this.formatMoney(payment.amount);
        };
        this.subtotal = (payment) => {
            return this.formatNumber(payment.amount, {
                money: false,
            });
        };
        this.subtotalFormatted = (payment) => {
            return this.formatMoney(payment.amount);
        };
        this.paymentNumber = (payment) => {
            return payment.paymentReceiveNo;
        };
        this.entries = (payment) => {
            return this.item(payment.entries, new GetPaymentReceivedEntryMailState());
        };
        this.transform = (object) => {
            return {
                ...this.options.mailOptions,
                ...object,
            };
        };
    }
}
exports.GetPaymentReceivedMailStateTransformer = GetPaymentReceivedMailStateTransformer;
class GetPaymentReceivedEntryMailState extends PaymentReceivedEntryTransformer_1.PaymentReceivedEntryTransfromer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return ['paidAmount', 'invoiceNumber'];
        };
        this.excludeAttributes = () => {
            return ['*'];
        };
        this.paidAmount = (entry) => {
            return this.paymentAmountFormatted(entry);
        };
        this.invoiceNumber = (entry) => {
            return entry.invoice.invoiceNo;
        };
    }
}
exports.GetPaymentReceivedEntryMailState = GetPaymentReceivedEntryMailState;
//# sourceMappingURL=GetPaymentReceivedMailState.transformer.js.map