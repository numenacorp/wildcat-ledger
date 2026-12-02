"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetPaymentReceivedMailTemplateAttrsTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class GetPaymentReceivedMailTemplateAttrsTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'companyLogoUri',
                'companyName',
                'primaryColor',
                'total',
                'totalLabel',
                'subtotal',
                'subtotalLabel',
                'paymentNumberLabel',
                'paymentNumber',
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
    total() {
        return this.options.paymentReceived.formattedAmount;
    }
    totalLabel() {
        return this.context.i18n.t('payment_receive.mail.total');
    }
    subtotal() {
        return this.options.paymentReceived.formattedAmount;
    }
    subtotalLabel() {
        return this.context.i18n.t('payment_receive.mail.subtotal');
    }
    paymentNumberLabel() {
        return this.context.i18n.t('payment_receive.mail.payment_number', {
            args: { paymentNumber: this.paymentNumber() },
        });
    }
    paymentNumber() {
        return this.options.paymentReceived.paymentReceiveNumber;
    }
    items() {
        return this.item(this.options.paymentReceived.entries, new GetPaymentReceivedMailTemplateItemAttrsTransformer());
    }
}
exports.GetPaymentReceivedMailTemplateAttrsTransformer = GetPaymentReceivedMailTemplateAttrsTransformer;
class GetPaymentReceivedMailTemplateItemAttrsTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return ['label', 'total'];
        };
        this.excludeAttributes = () => {
            return ['*'];
        };
    }
    label(entry) {
        return entry.invoice.invoiceNo;
    }
    total(entry) {
        return entry.paymentAmountFormatted;
    }
}
//# sourceMappingURL=GetPaymentReceivedMailTemplateAttrs.transformer.js.map