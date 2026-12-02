"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetCreditNoteMailStateTransformer = void 0;
const ItemEntry_transformer_1 = require("../../TransactionItemEntry/ItemEntry.transformer");
const CreditNoteTransformer_1 = require("./CreditNoteTransformer");
class GetCreditNoteMailStateTransformer extends CreditNoteTransformer_1.CreditNoteTransformer {
    constructor() {
        super(...arguments);
        this.excludeAttributes = () => {
            return ['*'];
        };
        this.includeAttributes = () => {
            return [
                'creditNoteDate',
                'creditNoteDateFormatted',
                'total',
                'totalFormatted',
                'subtotal',
                'subtotalFormatted',
                'discountAmount',
                'discountAmountFormatted',
                'discountPercentage',
                'discountPercentageFormatted',
                'discountLabel',
                'adjustment',
                'adjustmentFormatted',
                'adjustmentLabel',
                'creditNoteNumber',
                'entries',
                'companyName',
                'companyLogoUri',
                'primaryColor',
                'customerName',
            ];
        };
        this.customerName = (creditNote) => {
            return creditNote.customer.displayName;
        };
        this.companyName = () => {
            return this.context.organization.name;
        };
        this.companyLogoUri = (creditNote) => {
            return creditNote.pdfTemplate?.companyLogoUri || null;
        };
        this.primaryColor = (creditNote) => {
            return creditNote.pdfTemplate?.attributes?.primaryColor || null;
        };
        this.creditNoteDateFormatted = (creditNote) => {
            return this.formattedCreditNoteDate(creditNote);
        };
        this.subtotalFormatted = (creditNote) => {
            return this.formattedSubtotal(creditNote);
        };
        this.entries = (creditNote) => {
            return this.item(creditNote.entries, new GetCreditNoteMailStateEntryTransformer(), {
                currencyCode: creditNote.currencyCode,
            });
        };
        this.transform = (object) => {
            return {
                ...this.options.mailOptions,
                ...object,
            };
        };
    }
    total(creditNote) {
        return creditNote.amount;
    }
    subtotal(creditNote) {
        return creditNote.amount;
    }
    discountLabel(creditNote) {
        return creditNote.discountType === 'percentage'
            ? this.context.i18n.t('credit_note.mail.discount_with_percentage', {
                args: { percentage: this.discountPercentageFormatted(creditNote) },
            })
            : this.context.i18n.t('credit_note.mail.discount');
    }
    adjustmentLabel() {
        return this.context.i18n.t('credit_note.mail.adjustment');
    }
}
exports.GetCreditNoteMailStateTransformer = GetCreditNoteMailStateTransformer;
class GetCreditNoteMailStateEntryTransformer extends ItemEntry_transformer_1.ItemEntryTransformer {
    constructor() {
        super(...arguments);
        this.excludeAttributes = () => {
            return ['*'];
        };
        this.name = (entry) => {
            return entry.item.name;
        };
        this.includeAttributes = () => {
            return [
                'name',
                'quantity',
                'unitPrice',
                'unitPriceFormatted',
                'total',
                'totalFormatted',
            ];
        };
    }
}
//# sourceMappingURL=GetCreditNoteMailState.transformer.js.map