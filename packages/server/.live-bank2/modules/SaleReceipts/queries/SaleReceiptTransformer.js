"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SaleReceiptTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
const ItemEntry_transformer_1 = require("../../TransactionItemEntry/ItemEntry.transformer");
const Attachment_transformer_1 = require("../../Attachments/Attachment.transformer");
class SaleReceiptTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'formattedSubtotal',
                'formattedAmount',
                'formattedReceiptDate',
                'formattedClosedAtDate',
                'formattedCreatedAt',
                'subtotalFormatted',
                'subtotalLocalFormatted',
                'totalFormatted',
                'totalLocalFormatted',
                'discountAmountFormatted',
                'discountPercentageFormatted',
                'adjustmentFormatted',
                'paidFormatted',
                'entries',
                'attachments',
            ];
        };
        this.formattedReceiptDate = (receipt) => {
            return this.formatDate(receipt.receiptDate);
        };
        this.formattedClosedAtDate = (receipt) => {
            return this.formatDate(receipt.closedAt);
        };
        this.formattedCreatedAt = (receipt) => {
            return this.formatDate(receipt.createdAt);
        };
        this.subtotalFormatted = (receipt) => {
            return this.formatNumber(receipt.subtotal, { money: false });
        };
        this.subtotalLocalFormatted = (receipt) => {
            return this.formatNumber(receipt.subtotalLocal, {
                currencyCode: receipt.currencyCode,
            });
        };
        this.totalFormatted = (receipt) => {
            return this.formatNumber(receipt.total, { money: false });
        };
        this.totalLocalFormatted = (receipt) => {
            return this.formatNumber(receipt.totalLocal, { money: false });
        };
        this.formattedSubtotal = (receipt) => {
            return this.formatNumber(receipt.amount, { money: false });
        };
        this.formattedAmount = (receipt) => {
            return this.formatNumber(receipt.amount, {
                currencyCode: receipt.currencyCode,
            });
        };
        this.discountAmountFormatted = (receipt) => {
            return this.formatNumber(receipt.discountAmount, {
                currencyCode: receipt.currencyCode,
            });
        };
        this.discountPercentageFormatted = (receipt) => {
            return receipt.discountPercentage ? `${receipt.discountPercentage}%` : '';
        };
        this.adjustmentFormatted = (receipt) => {
            return this.formatMoney(receipt.adjustment, {
                currencyCode: receipt.currencyCode,
            });
        };
        this.paidFormatted = (receipt) => {
            return this.formatNumber(receipt.paid, {
                currencyCode: receipt.currencyCode,
            });
        };
        this.entries = (receipt) => {
            return this.item(receipt.entries, new ItemEntry_transformer_1.ItemEntryTransformer(), {
                currencyCode: receipt.currencyCode,
            });
        };
        this.attachments = (receipt) => {
            return this.item(receipt.attachments, new Attachment_transformer_1.AttachmentTransformer());
        };
    }
}
exports.SaleReceiptTransformer = SaleReceiptTransformer;
//# sourceMappingURL=SaleReceiptTransformer.js.map