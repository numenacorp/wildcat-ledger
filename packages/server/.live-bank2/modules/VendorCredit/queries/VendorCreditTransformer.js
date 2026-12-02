"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VendorCreditTransformer = void 0;
const Attachment_transformer_1 = require("../../Attachments/Attachment.transformer");
const ItemEntry_transformer_1 = require("../../TransactionItemEntry/ItemEntry.transformer");
const Transformer_1 = require("../../Transformer/Transformer");
class VendorCreditTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'formattedAmount',
                'formattedSubtotal',
                'formattedVendorCreditDate',
                'formattedCreatedAt',
                'formattedCreditsRemaining',
                'formattedInvoicedAmount',
                'discountAmountFormatted',
                'discountPercentageFormatted',
                'discountAmountLocalFormatted',
                'adjustmentFormatted',
                'adjustmentLocalFormatted',
                'totalFormatted',
                'entries',
                'attachments',
            ];
        };
        this.formattedVendorCreditDate = (vendorCredit) => {
            return this.formatDate(vendorCredit.vendorCreditDate);
        };
        this.formattedCreatedAt = (vendorCredit) => {
            return this.formatDate(vendorCredit.createdAt);
        };
        this.formattedAmount = (vendorCredit) => {
            return this.formatNumber(vendorCredit.amount, {
                currencyCode: vendorCredit.currencyCode,
            });
        };
        this.formattedSubtotal = (vendorCredit) => {
            return this.formatNumber(vendorCredit.amount, { money: false });
        };
        this.formattedCreditsRemaining = (credit) => {
            return this.formatNumber(credit.creditsRemaining, {
                currencyCode: credit.currencyCode,
            });
        };
        this.discountAmountFormatted = (credit) => {
            return this.formatNumber(credit.discountAmount, {
                currencyCode: credit.currencyCode,
                excerptZero: true,
            });
        };
        this.discountAmountLocalFormatted = (credit) => {
            return this.formatNumber(credit.discountAmountLocal, {
                currencyCode: this.context.organization.baseCurrency,
                excerptZero: true,
            });
        };
        this.discountPercentageFormatted = (credit) => {
            return credit.discountPercentage ? `${credit.discountPercentage}%` : '';
        };
        this.adjustmentFormatted = (credit) => {
            return this.formatNumber(credit.adjustment, {
                currencyCode: credit.currencyCode,
                excerptZero: true,
            });
        };
        this.adjustmentLocalFormatted = (credit) => {
            return this.formatNumber(credit.adjustmentLocal, {
                currencyCode: this.context.organization.baseCurrency,
                excerptZero: true,
            });
        };
        this.formattedInvoicedAmount = (credit) => {
            return this.formatNumber(credit.invoicedAmount, {
                currencyCode: credit.currencyCode,
            });
        };
        this.totalFormatted = (credit) => {
            return this.formatNumber(credit.total, {
                currencyCode: credit.currencyCode,
            });
        };
        this.entries = (vendorCredit) => {
            return this.item(vendorCredit.entries, new ItemEntry_transformer_1.ItemEntryTransformer(), {
                currencyCode: vendorCredit.currencyCode,
            });
        };
        this.attachments = (vendorCredit) => {
            return this.item(vendorCredit.attachments, new Attachment_transformer_1.AttachmentTransformer());
        };
    }
}
exports.VendorCreditTransformer = VendorCreditTransformer;
//# sourceMappingURL=VendorCreditTransformer.js.map