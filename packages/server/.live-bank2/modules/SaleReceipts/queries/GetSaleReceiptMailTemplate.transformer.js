"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetSaleReceiptMailTemplateAttributesTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class GetSaleReceiptMailTemplateAttributesTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'companyLogoUri',
                'companyName',
                'primaryColor',
                'receiptAmount',
                'receiptMessage',
                'date',
                'dateLabel',
                'receiptNumber',
                'receiptNumberLabel',
                'total',
                'totalLabel',
                'subtotal',
                'subtotalLabel',
                'paidAmount',
                'paidAmountLabel',
                'discount',
                'discountLabel',
                'adjustment',
                'adjustmentLabel',
                'items',
            ];
        };
        this.excludeAttributes = () => {
            return ['*'];
        };
    }
    companyLogoUri() {
        return this.options.brandingTemplate?.companyLogoUri;
    }
    companyName() {
        return this.context.organization.name;
    }
    primaryColor() {
        return this.options?.brandingTemplate?.attributes?.primaryColor;
    }
    receiptNumber() {
        return this.options.receipt.receiptNumber;
    }
    receiptNumberLabel() {
        return this.context.i18n.t('receipt.mail.receipt_number', {
            args: { receiptNumber: this.receiptNumber() },
        });
    }
    date() {
        return this.options.receipt.date;
    }
    dateLabel() {
        return this.context.i18n.t('receipt.mail.date');
    }
    total() {
        return this.options.receipt.totalFormatted;
    }
    totalLabel() {
        return this.context.i18n.t('receipt.mail.total');
    }
    discount() {
        return this.options.receipt?.discountAmountFormatted;
    }
    discountLabel() {
        return this.context.i18n.t('receipt.mail.discount');
    }
    adjustment() {
        return this.options.receipt?.adjustmentFormatted;
    }
    adjustmentLabel() {
        return this.context.i18n.t('receipt.mail.adjustment');
    }
    subtotal() {
        return this.options.receipt.subtotalFormatted;
    }
    subtotalLabel() {
        return this.context.i18n.t('receipt.mail.subtotal');
    }
    items() {
        return this.item(this.options.receipt.entries, new GetSaleReceiptMailTemplateEntryAttributesTransformer());
    }
}
exports.GetSaleReceiptMailTemplateAttributesTransformer = GetSaleReceiptMailTemplateAttributesTransformer;
class GetSaleReceiptMailTemplateEntryAttributesTransformer extends Transformer_1.Transformer {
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
//# sourceMappingURL=GetSaleReceiptMailTemplate.transformer.js.map