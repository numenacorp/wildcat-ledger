"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetSaleInvoiceMailStateTransformer = void 0;
const ItemEntry_transformer_1 = require("../../TransactionItemEntry/ItemEntry.transformer");
const SaleInvoice_transformer_1 = require("./SaleInvoice.transformer");
class GetSaleInvoiceMailStateTransformer extends SaleInvoice_transformer_1.SaleInvoiceTransformer {
    constructor() {
        super(...arguments);
        this.excludeAttributes = () => {
            return ['*'];
        };
        this.includeAttributes = () => {
            return [
                'invoiceDate',
                'invoiceDateFormatted',
                'dueDate',
                'dueDateFormatted',
                'dueAmount',
                'dueAmountFormatted',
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
                'invoiceNo',
                'entries',
                'companyName',
                'companyLogoUri',
                'primaryColor',
                'customerName',
            ];
        };
        this.customerName = (invoice) => {
            return invoice.customer.displayName;
        };
        this.companyName = () => {
            return this.context.organization.name;
        };
        this.companyLogoUri = (invoice) => {
            return invoice.pdfTemplate?.companyLogoUri;
        };
        this.primaryColor = (invoice) => {
            return invoice.pdfTemplate?.attributes?.primaryColor;
        };
        this.entries = (invoice) => {
            return this.item(invoice.entries, new GetSaleInvoiceMailStateEntryTransformer(), {
                currencyCode: invoice.currencyCode,
            });
        };
        this.transform = (object) => {
            return {
                ...this.options.mailOptions,
                ...object,
            };
        };
    }
    discountLabel(invoice) {
        return invoice.discountType === 'percentage'
            ? this.context.i18n.t('invoice.mail.discount_with_percentage', {
                args: { percentage: this.discountPercentageFormatted(invoice) },
            })
            : this.context.i18n.t('invoice.mail.discount');
    }
}
exports.GetSaleInvoiceMailStateTransformer = GetSaleInvoiceMailStateTransformer;
class GetSaleInvoiceMailStateEntryTransformer extends ItemEntry_transformer_1.ItemEntryTransformer {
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
                'quantityFormatted',
                'rate',
                'rateFormatted',
                'total',
                'totalFormatted',
            ];
        };
    }
}
//# sourceMappingURL=GetSaleInvoiceMailState.transformer.js.map