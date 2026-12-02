"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.transformInvoiceToPdfTemplate = exports.mergePdfTemplateWithDefaultAttributes = void 0;
const lodash_1 = require("lodash");
const address_text_format_1 = require("../../utils/address-text-format");
const mergePdfTemplateWithDefaultAttributes = (brandingTemplate, defaultAttributes = {}) => {
    const brandingAttributes = (0, lodash_1.pickBy)(brandingTemplate, (val, key) => val !== null && Object.keys(defaultAttributes).includes(key));
    return {
        ...defaultAttributes,
        ...brandingAttributes,
    };
};
exports.mergePdfTemplateWithDefaultAttributes = mergePdfTemplateWithDefaultAttributes;
const transformInvoiceToPdfTemplate = (invoice) => {
    return {
        dueDate: invoice.dueDateFormatted,
        dateIssue: invoice.invoiceDateFormatted,
        invoiceNumber: invoice.invoiceNo,
        total: invoice.totalFormatted,
        subtotal: invoice.subtotalFormatted,
        paymentMade: invoice.paymentAmountFormatted,
        dueAmount: invoice.dueAmountFormatted,
        termsConditions: invoice.termsConditions,
        statement: invoice.invoiceMessage,
        lines: invoice.entries.map((entry) => ({
            item: entry.item.name,
            description: entry.description,
            rate: entry.rateFormatted,
            quantity: entry.quantityFormatted,
            total: entry.totalFormatted,
        })),
        taxes: invoice.taxes.map((tax) => ({
            label: tax.name,
            amount: tax.taxRateAmountFormatted,
        })),
        discount: invoice.discountAmountFormatted,
        discountLabel: invoice.discountPercentageFormatted
            ? `Discount [${invoice.discountPercentageFormatted}]`
            : 'Discount',
        customerAddress: (0, address_text_format_1.contactAddressTextFormat)(invoice.customer),
    };
};
exports.transformInvoiceToPdfTemplate = transformInvoiceToPdfTemplate;
//# sourceMappingURL=utils.js.map