"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BillPaymentTransformer = void 0;
const BillPaymentEntry_transformer_1 = require("./BillPaymentEntry.transformer");
const Transformer_1 = require("../../Transformer/Transformer");
const Attachment_transformer_1 = require("../../Attachments/Attachment.transformer");
class BillPaymentTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'formattedPaymentDate',
                'formattedCreatedAt',
                'formattedAmount',
                'formattedTotal',
                'formattedSubtotal',
                'entries',
                'attachments',
            ];
        };
        this.formattedPaymentDate = (billPayment) => {
            return this.formatDate(billPayment.paymentDate);
        };
        this.formattedCreatedAt = (billPayment) => {
            return this.formatDate(billPayment.createdAt);
        };
        this.formattedAmount = (billPayment) => {
            return this.formatNumber(billPayment.amount, {
                currencyCode: billPayment.currencyCode,
            });
        };
        this.formattedTotal = (billPayment) => {
            return this.formatNumber(billPayment.amount, {
                currencyCode: billPayment.currencyCode,
                money: true,
            });
        };
        this.formattedSubtotal = (billPayment) => {
            return this.formatNumber(billPayment.amount, {
                currencyCode: billPayment.currencyCode,
            });
        };
        this.entries = (billPayment) => {
            return this.item(billPayment.entries, new BillPaymentEntry_transformer_1.BillPaymentEntryTransformer());
        };
        this.attachments = (billPayment) => {
            return this.item(billPayment.attachments, new Attachment_transformer_1.AttachmentTransformer());
        };
    }
}
exports.BillPaymentTransformer = BillPaymentTransformer;
//# sourceMappingURL=BillPaymentTransformer.js.map