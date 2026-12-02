"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetEstimateMailTemplateAttributesTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class GetEstimateMailTemplateAttributesTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'companyLogoUri',
                'companyName',
                'estimateAmount',
                'primaryColor',
                'estimateAmount',
                'estimateMessage',
                'dueDate',
                'dueDateLabel',
                'estimateNumber',
                'estimateNumberLabel',
                'total',
                'totalLabel',
                'subtotal',
                'subtotalLabel',
                'dueAmount',
                'dueAmountLabel',
                'discount',
                'discountLabel',
                'adjustment',
                'adjustmentLabel',
                'viewEstimateButtonLabel',
                'viewEstimateButtonUrl',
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
    estimateNumber() {
        return this.options.estimate.estimateNumber;
    }
    estimateNumberLabel() {
        return this.context.i18n.t('estimate.mail.estimate_number', {
            args: { estimateNumber: this.estimateNumber() },
        });
    }
    expirationDate() {
        return this.options.estimate.formattedExpirationDate;
    }
    expirationDateLabel() {
        return this.context.i18n.t('estimate.mail.expiration_date', {
            args: { expirationDate: this.expirationDate() },
        });
    }
    total() {
        return this.options.estimate.totalFormatted;
    }
    totalLabel() {
        return this.context.i18n.t('estimate.mail.total');
    }
    discount() {
        return this.options.estimate?.discountAmountFormatted;
    }
    discountLabel() {
        return this.context.i18n.t('estimate.mail.discount');
    }
    adjustment() {
        return this.options.estimate?.adjustmentFormatted;
    }
    adjustmentLabel() {
        return this.context.i18n.t('estimate.mail.adjustment');
    }
    subtotal() {
        return this.options.estimate.formattedSubtotal;
    }
    subtotalLabel() {
        return this.context.i18n.t('estimate.mail.subtotal');
    }
    items() {
        return this.item(this.options.estimate.entries, new GetEstimateMailTemplateEntryAttributesTransformer());
    }
}
exports.GetEstimateMailTemplateAttributesTransformer = GetEstimateMailTemplateAttributesTransformer;
class GetEstimateMailTemplateEntryAttributesTransformer extends Transformer_1.Transformer {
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
//# sourceMappingURL=GetEstimateMailTemplateAttributes.transformer.js.map