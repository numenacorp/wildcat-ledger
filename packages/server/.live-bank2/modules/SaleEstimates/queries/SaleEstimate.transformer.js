"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SaleEstimateTransfromer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
const ItemEntry_transformer_1 = require("../../TransactionItemEntry/ItemEntry.transformer");
const Attachment_transformer_1 = require("../../Attachments/Attachment.transformer");
class SaleEstimateTransfromer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'formattedSubtotal',
                'formattedAmount',
                'formattedEstimateDate',
                'formattedExpirationDate',
                'formattedDeliveredAtDate',
                'formattedApprovedAtDate',
                'formattedRejectedAtDate',
                'discountAmountFormatted',
                'discountPercentageFormatted',
                'adjustmentFormatted',
                'totalFormatted',
                'totalLocalFormatted',
                'formattedCreatedAt',
                'entries',
                'attachments',
            ];
        };
        this.formattedEstimateDate = (estimate) => {
            return this.formatDate(estimate.estimateDate);
        };
        this.formattedExpirationDate = (estimate) => {
            return this.formatDate(estimate.expirationDate);
        };
        this.formattedCreatedAt = (estimate) => {
            return this.formatDate(estimate.createdAt);
        };
        this.formattedDeliveredAtDate = (estimate) => {
            return this.formatDate(estimate.deliveredAt);
        };
        this.formattedApprovedAtDate = (estimate) => {
            return this.formatDate(estimate.approvedAt);
        };
        this.formattedRejectedAtDate = (estimate) => {
            return this.formatDate(estimate.rejectedAt);
        };
        this.formattedAmount = (estimate) => {
            return this.formatNumber(estimate.amount, {
                currencyCode: estimate.currencyCode,
            });
        };
        this.formattedSubtotal = (estimate) => {
            return this.formatNumber(estimate.amount, { money: false });
        };
        this.discountAmountFormatted = (estimate) => {
            return this.formatNumber(estimate.discountAmount, {
                currencyCode: estimate.currencyCode,
                excerptZero: true,
            });
        };
        this.discountPercentageFormatted = (estimate) => {
            return estimate.discountPercentage ? `${estimate.discountPercentage}%` : '';
        };
        this.adjustmentFormatted = (estimate) => {
            return this.formatNumber(estimate.adjustment, {
                currencyCode: estimate.currencyCode,
                excerptZero: true,
            });
        };
        this.totalFormatted = (estimate) => {
            return this.formatMoney(estimate.total, {
                currencyCode: estimate.currencyCode,
            });
        };
        this.totalLocalFormatted = (estimate) => {
            return this.formatMoney(estimate.totalLocal, {
                currencyCode: estimate.currencyCode,
            });
        };
        this.entries = (estimate) => {
            return this.item(estimate.entries, new ItemEntry_transformer_1.ItemEntryTransformer(), {
                currencyCode: estimate.currencyCode,
            });
        };
        this.attachments = (estimate) => {
            return this.item(estimate.attachments, new Attachment_transformer_1.AttachmentTransformer());
        };
    }
}
exports.SaleEstimateTransfromer = SaleEstimateTransfromer;
//# sourceMappingURL=SaleEstimate.transformer.js.map