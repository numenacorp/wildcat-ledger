"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetInvoicePaymentLinkMetaTransformer = void 0;
const SaleInvoiceTaxEntry_transformer_1 = require("./SaleInvoiceTaxEntry.transformer");
const SaleInvoice_transformer_1 = require("./SaleInvoice.transformer");
const address_text_format_1 = require("../../../utils/address-text-format");
const Transformer_1 = require("../../Transformer/Transformer");
const ItemEntry_transformer_1 = require("../../TransactionItemEntry/ItemEntry.transformer");
const GetPdfTemplate_transformer_1 = require("../../PdfTemplate/queries/GetPdfTemplate.transformer");
class GetInvoicePaymentLinkMetaTransformer extends SaleInvoice_transformer_1.SaleInvoiceTransformer {
    constructor() {
        super(...arguments);
        this.excludeAttributes = () => {
            return ['*'];
        };
        this.includeAttributes = () => {
            return [
                'customerName',
                'dueAmount',
                'dueDateFormatted',
                'invoiceDateFormatted',
                'total',
                'totalFormatted',
                'totalLocalFormatted',
                'subtotal',
                'subtotalFormatted',
                'subtotalLocalFormatted',
                'dueAmount',
                'dueAmountFormatted',
                'paymentAmount',
                'paymentAmountFormatted',
                'dueDate',
                'dueDateFormatted',
                'invoiceNo',
                'invoiceMessage',
                'termsConditions',
                'entries',
                'taxes',
                'organization',
                'isReceivable',
                'hasStripePaymentMethod',
                'formattedCustomerAddress',
                'brandingTemplate',
            ];
        };
        this.entries = (invoice) => {
            return this.item(invoice.entries, new GetInvoicePaymentLinkEntryMetaTransformer(), {
                currencyCode: invoice.currencyCode,
            });
        };
        this.taxes = (invoice) => {
            return this.item(invoice.taxes, new GetInvoicePaymentLinkTaxEntryTransformer(), {
                subtotal: invoice.subtotal,
                isInclusiveTax: invoice.isInclusiveTax,
                currencyCode: invoice.currencyCode,
            });
        };
    }
    customerName(invoice) {
        return invoice.customer.displayName;
    }
    organization(_invoice) {
        return this.item(this.context.organization, new GetPaymentLinkOrganizationMetaTransformer());
    }
    brandingTemplate(invoice) {
        return this.item(invoice.pdfTemplate, new GetInvoicePaymentLinkBrandingTemplate());
    }
    isReceivable(invoice) {
        return invoice.dueAmount > 0;
    }
    hasStripePaymentMethod(invoice) {
        return invoice.paymentMethods.some((paymentMethod) => paymentMethod.paymentIntegration.service === 'Stripe');
    }
    get customerAddressFormat() {
        return `{ADDRESS_1}
{ADDRESS_2}
{CITY} {STATE} {POSTAL_CODE}
{COUNTRY}
{PHONE}`;
    }
    formattedCustomerAddress(invoice) {
        return (0, address_text_format_1.contactAddressTextFormat)(invoice.customer, this.customerAddressFormat);
    }
}
exports.GetInvoicePaymentLinkMetaTransformer = GetInvoicePaymentLinkMetaTransformer;
class GetPaymentLinkOrganizationMetaTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'primaryColor',
                'name',
                'address',
                'logoUri',
                'addressTextFormatted',
            ];
        };
        this.excludeAttributes = () => {
            return ['*'];
        };
    }
    addressTextFormatted() {
        return this.context.organization.addressTextFormatted;
    }
}
class GetInvoicePaymentLinkEntryMetaTransformer extends ItemEntry_transformer_1.ItemEntryTransformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'quantity',
                'quantityFormatted',
                'rate',
                'rateFormatted',
                'total',
                'totalFormatted',
                'itemName',
                'description',
            ];
        };
        this.excludeAttributes = () => {
            return ['*'];
        };
    }
    itemName(entry) {
        return entry.item.name;
    }
}
class GetInvoicePaymentLinkTaxEntryTransformer extends SaleInvoiceTaxEntry_transformer_1.SaleInvoiceTaxEntryTransformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return ['name', 'taxRateCode', 'taxRateAmount', 'taxRateAmountFormatted'];
        };
    }
}
class GetInvoicePaymentLinkBrandingTemplate extends GetPdfTemplate_transformer_1.GetPdfTemplateTransformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return ['companyLogoUri', 'primaryColor', 'secondaryColor'];
        };
        this.excludeAttributes = () => {
            return ['*'];
        };
        this.primaryColor = (template) => {
            return template.attributes?.primaryColor;
        };
        this.secondaryColor = (template) => {
            return template.attributes?.secondaryColor;
        };
    }
}
//# sourceMappingURL=GetInvoicePaymentLink.transformer.js.map