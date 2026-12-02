"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentReceiveTransfromer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
const PaymentReceivedEntryTransformer_1 = require("./PaymentReceivedEntryTransformer");
const Attachment_transformer_1 = require("../../Attachments/Attachment.transformer");
class PaymentReceiveTransfromer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'subtotalFormatted',
                'formatttedTotal',
                'formattedPaymentDate',
                'formattedCreatedAt',
                'formattedAmount',
                'formattedExchangeRate',
                'entries',
                'attachments',
            ];
        };
        this.formattedPaymentDate = (payment) => {
            return this.formatDate(payment.paymentDate);
        };
        this.formattedCreatedAt = (payment) => {
            return this.formatDate(payment.createdAt);
        };
        this.subtotalFormatted = (payment) => {
            return this.formatNumber(payment.amount, {
                currencyCode: payment.currencyCode,
            });
        };
        this.formatttedTotal = (payment) => {
            return this.formatNumber(payment.amount, {
                currencyCode: payment.currencyCode,
                money: true,
            });
        };
        this.formattedAmount = (payment) => {
            return this.formatNumber(payment.amount, {
                currencyCode: payment.currencyCode,
            });
        };
        this.formattedExchangeRate = (payment) => {
            return this.formatNumber(payment.exchangeRate);
        };
        this.entries = (payment) => {
            return this.item(payment.entries, new PaymentReceivedEntryTransformer_1.PaymentReceivedEntryTransfromer());
        };
        this.attachments = (payment) => {
            return this.item(payment.attachments, new Attachment_transformer_1.AttachmentTransformer());
        };
    }
}
exports.PaymentReceiveTransfromer = PaymentReceiveTransfromer;
//# sourceMappingURL=PaymentReceivedTransformer.js.map