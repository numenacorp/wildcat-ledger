"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetCreditNoteMailTemplateAttributesTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class GetCreditNoteMailTemplateAttributesTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'companyLogoUri',
                'companyName',
                'creditNoteNumber',
                'creditNoteNumberLabel',
                'primaryColor',
                'preview',
                'total',
                'totalLabel',
                'subtotal',
                'subtotalLabel',
                'discount',
                'discountLabel',
                'adjustment',
                'adjustmentLabel',
                'viewButtonLabel',
                'viewButtonUrl',
                'items',
            ];
        };
        this.excludeAttributes = () => {
            return ['*'];
        };
    }
    companyLogoUri() {
        return (this.options.brandingTemplate?.companyLogoUri ||
            this.options.brandingTemplate?.attributes?.companyLogoUri ||
            null);
    }
    companyName() {
        return this.context.organization.name;
    }
    primaryColor() {
        return this.options.brandingTemplate?.attributes?.primaryColor || null;
    }
    creditNoteNumber() {
        return this.options.creditNote.creditNoteNumber;
    }
    creditNoteNumberLabel() {
        return this.context.i18n.t('credit_note.mail.credit_note_number', {
            args: { creditNoteNumber: this.creditNoteNumber() },
        });
    }
    preview() {
        return this.context.i18n.t('credit_note.mail.preview', {
            args: {
                creditNoteNumber: this.options.creditNote.creditNoteNumber,
                organizationName: this.context.organization.name,
            },
        });
    }
    total() {
        return this.options.creditNote.totalFormatted;
    }
    totalLabel() {
        return this.context.i18n.t('credit_note.mail.total');
    }
    discount() {
        return this.options.creditNote?.discountAmountFormatted;
    }
    discountLabel() {
        return this.context.i18n.t('credit_note.mail.discount');
    }
    adjustment() {
        return this.options.creditNote?.adjustmentFormatted;
    }
    adjustmentLabel() {
        return this.context.i18n.t('credit_note.mail.adjustment');
    }
    subtotal() {
        return this.options.creditNote.formattedSubtotal;
    }
    subtotalLabel() {
        return this.context.i18n.t('credit_note.mail.subtotal');
    }
    viewButtonLabel() {
        return this.context.i18n.t('credit_note.mail.view_credit_note');
    }
    items() {
        return this.item(this.options.creditNote.entries, new GetCreditNoteMailTemplateEntryAttributesTransformer());
    }
}
exports.GetCreditNoteMailTemplateAttributesTransformer = GetCreditNoteMailTemplateAttributesTransformer;
class GetCreditNoteMailTemplateEntryAttributesTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return ['label', 'quantity', 'rate', 'total'];
        };
        this.excludeAttributes = () => {
            return ['*'];
        };
    }
    label(entry) {
        return entry?.item?.name;
    }
    quantity(entry) {
        return entry?.quantity;
    }
    rate(entry) {
        return entry?.rateFormatted;
    }
    total(entry) {
        return entry?.totalFormatted;
    }
}
//# sourceMappingURL=GetCreditNoteMailTemplateAttributes.transformer.js.map