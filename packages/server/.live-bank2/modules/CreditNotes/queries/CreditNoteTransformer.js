"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreditNoteTransformer = void 0;
const Attachment_transformer_1 = require("../../Attachments/Attachment.transformer");
const ItemEntry_transformer_1 = require("../../TransactionItemEntry/ItemEntry.transformer");
const Transformer_1 = require("../../Transformer/Transformer");
class CreditNoteTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'formattedCreditsRemaining',
                'formattedCreditNoteDate',
                'formattedCreatedAt',
                'formattedCreatedAt',
                'formattedAmount',
                'formattedCreditsUsed',
                'formattedSubtotal',
                'discountAmountFormatted',
                'discountAmountLocalFormatted',
                'discountPercentageFormatted',
                'adjustmentFormatted',
                'adjustmentLocalFormatted',
                'totalFormatted',
                'totalLocalFormatted',
                'entries',
                'attachments',
            ];
        };
        this.formattedCreditNoteDate = (credit) => {
            return this.formatDate(credit.creditNoteDate);
        };
        this.formattedCreatedAt = (credit) => {
            return this.formatDate(credit.createdAt);
        };
        this.formattedAmount = (credit) => {
            return this.formatNumber(credit.amount, {
                currencyCode: credit.currencyCode,
            });
        };
        this.formattedCreditsRemaining = (credit) => {
            return this.formatNumber(credit.creditsRemaining, {
                currencyCode: credit.currencyCode,
            });
        };
        this.formattedCreditsUsed = (credit) => {
            return this.formatNumber(credit.creditsUsed, {
                currencyCode: credit.currencyCode,
            });
        };
        this.formattedSubtotal = (credit) => {
            return this.formatNumber(credit.amount);
        };
        this.discountAmountFormatted = (credit) => {
            return this.formatNumber(credit.discountAmount, {
                currencyCode: credit.currencyCode,
                excerptZero: true,
            });
        };
        this.discountAmountLocalFormatted = (credit) => {
            return this.formatNumber(credit.discountAmountLocal, {
                currencyCode: credit.currencyCode,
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
        this.totalFormatted = (credit) => {
            return this.formatNumber(credit.total, {
                currencyCode: credit.currencyCode,
                money: true,
            });
        };
        this.totalLocalFormatted = (credit) => {
            return this.formatNumber(credit.totalLocal, {
                currencyCode: credit.currencyCode,
                money: true,
            });
        };
        this.entries = (credit) => {
            return this.item(credit.entries, new ItemEntry_transformer_1.ItemEntryTransformer(), {
                currencyCode: credit.currencyCode,
            });
        };
        this.attachments = (creditNote) => {
            return this.item(creditNote.attachments, new Attachment_transformer_1.AttachmentTransformer());
        };
    }
}
exports.CreditNoteTransformer = CreditNoteTransformer;
//# sourceMappingURL=CreditNoteTransformer.js.map