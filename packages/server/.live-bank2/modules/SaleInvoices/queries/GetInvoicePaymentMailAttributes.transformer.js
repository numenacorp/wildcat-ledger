"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetInvoicePaymentMailAttributesTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class GetInvoicePaymentMailAttributesTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'companyLogoUri',
                'companyName',
                'invoiceAmount',
                'primaryColor',
                'invoiceAmount',
                'invoiceMessage',
                'dueDate',
                'dueDateLabel',
                'invoiceNumber',
                'invoiceNumberLabel',
                'total',
                'totalLabel',
                'subtotal',
                'subtotalLabel',
                'discount',
                'discountLabel',
                'adjustment',
                'adjustmentLabel',
                'dueAmount',
                'dueAmountLabel',
                'viewInvoiceButtonLabel',
                'viewInvoiceButtonUrl',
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
    invoiceAmount() {
        return this.options.invoice.totalFormatted;
    }
    primaryColor() {
        return this.options?.brandingTemplate?.attributes?.primaryColor;
    }
    invoiceMessage() {
        return '';
    }
    dueDate() {
        return this.options?.invoice?.dueDateFormatted;
    }
    dueDateLabel() {
        return this.context.i18n.t('invoice.mail.due_date', {
            args: { dueDate: this.dueDate() },
        });
    }
    invoiceNumber() {
        return this.options?.invoice?.invoiceNo;
    }
    invoiceNumberLabel() {
        return this.context.i18n.t('invoice.mail.invoice_number', {
            args: { invoiceNumber: this.invoiceNumber() },
        });
    }
    subtotal() {
        return this.options.invoice?.subtotalFormatted;
    }
    subtotalLabel() {
        return this.context.i18n.t('invoice.mail.subtotal');
    }
    discount() {
        return this.options.invoice?.discountAmountFormatted;
    }
    discountLabel() {
        return this.context.i18n.t('invoice.mail.discount');
    }
    adjustment() {
        return this.options.invoice?.adjustmentFormatted;
    }
    adjustmentLabel() {
        return this.context.i18n.t('invoice.mail.adjustment');
    }
    total() {
        return this.options.invoice?.totalFormatted;
    }
    totalLabel() {
        return this.context.i18n.t('invoice.mail.total');
    }
    dueAmount() {
        return this.options?.invoice.dueAmountFormatted;
    }
    dueAmountLabel() {
        return this.context.i18n.t('invoice.mail.due_amount');
    }
    viewInvoiceButtonLabel() {
        return this.context.i18n.t('invoice.mail.view_invoice');
    }
    viewInvoiceButtonUrl() {
        return '';
    }
    items() {
        return this.item(this.options.invoice?.entries, new GetInvoiceMailTemplateItemAttrsTransformer());
    }
}
exports.GetInvoicePaymentMailAttributesTransformer = GetInvoicePaymentMailAttributesTransformer;
class GetInvoiceMailTemplateItemAttrsTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return ['quantity', 'label', 'rate'];
        };
        this.excludeAttributes = () => {
            return ['*'];
        };
    }
    quantity(entry) {
        return entry?.quantity;
    }
    label(entry) {
        return entry?.item?.name;
    }
    rate(entry) {
        return entry?.rateFormatted;
    }
}
//# sourceMappingURL=GetInvoicePaymentMailAttributes.transformer.js.map