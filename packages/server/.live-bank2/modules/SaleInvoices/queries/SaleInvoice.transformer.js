"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SaleInvoiceTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
const ItemEntry_transformer_1 = require("../../TransactionItemEntry/ItemEntry.transformer");
const Attachment_transformer_1 = require("../../Attachments/Attachment.transformer");
const SaleInvoiceTaxEntry_transformer_1 = require("./SaleInvoiceTaxEntry.transformer");
const Discount_1 = require("../../../common/types/Discount");
class SaleInvoiceTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'invoiceDateFormatted',
                'dueDateFormatted',
                'createdAtFormatted',
                'dueAmountFormatted',
                'paymentAmountFormatted',
                'balanceAmountFormatted',
                'exchangeRateFormatted',
                'subtotalFormatted',
                'subtotalLocalFormatted',
                'subtotalExludingTaxFormatted',
                'taxAmountWithheldFormatted',
                'taxAmountWithheldLocalFormatted',
                'totalFormatted',
                'totalLocalFormatted',
                'discountAmountFormatted',
                'discountPercentageFormatted',
                'adjustmentFormatted',
                'taxes',
                'entries',
                'attachments',
            ];
        };
        this.invoiceDateFormatted = (invoice) => {
            return this.formatDate(invoice.invoiceDate);
        };
        this.dueDateFormatted = (invoice) => {
            return this.formatDate(invoice.dueDate);
        };
        this.createdAtFormatted = (invoice) => {
            return this.formatDate(invoice.createdAt);
        };
        this.dueAmountFormatted = (invoice) => {
            return this.formatNumber(invoice.dueAmount, {
                currencyCode: invoice.currencyCode,
                money: true,
            });
        };
        this.paymentAmountFormatted = (invoice) => {
            return this.formatNumber(invoice.paymentAmount, {
                currencyCode: invoice.currencyCode,
            });
        };
        this.balanceAmountFormatted = (invoice) => {
            return this.formatNumber(invoice.balanceAmount, {
                currencyCode: invoice.currencyCode,
            });
        };
        this.exchangeRateFormatted = (invoice) => {
            return this.formatNumber(invoice.exchangeRate, { money: false });
        };
        this.subtotalFormatted = (invoice) => {
            return this.formatNumber(invoice.subtotal, {
                currencyCode: this.context.organization.baseCurrency,
            });
        };
        this.subtotalLocalFormatted = (invoice) => {
            return this.formatNumber(invoice.subtotalLocal, {
                currencyCode: invoice.currencyCode,
            });
        };
        this.subtotalExludingTaxFormatted = (invoice) => {
            return this.formatNumber(invoice.subtotalExludingTax, {
                currencyCode: invoice.currencyCode,
            });
        };
        this.taxAmountWithheldFormatted = (invoice) => {
            return this.formatNumber(invoice.taxAmountWithheld, {
                currencyCode: invoice.currencyCode,
            });
        };
        this.taxAmountWithheldLocalFormatted = (invoice) => {
            return this.formatNumber(invoice.taxAmountWithheldLocal, {
                currencyCode: this.context.organization.baseCurrency,
            });
        };
        this.totalFormatted = (invoice) => {
            return this.formatNumber(invoice.total, {
                currencyCode: invoice.currencyCode,
                money: true,
            });
        };
        this.totalLocalFormatted = (invoice) => {
            return this.formatNumber(invoice.totalLocal, {
                currencyCode: this.context.organization.baseCurrency,
            });
        };
        this.discountAmountFormatted = (invoice) => {
            return this.formatNumber(invoice.discountAmount, {
                currencyCode: invoice.currencyCode,
            });
        };
        this.discountPercentageFormatted = (invoice) => {
            return invoice.discountType === Discount_1.DiscountType.Percentage
                ? `${invoice.discount}%`
                : '';
        };
        this.adjustmentFormatted = (invoice) => {
            return this.formatNumber(invoice.adjustment, {
                currencyCode: invoice.currencyCode,
            });
        };
        this.taxes = (invoice) => {
            return this.item(invoice.taxes, new SaleInvoiceTaxEntry_transformer_1.SaleInvoiceTaxEntryTransformer(), {
                subtotal: invoice.subtotal,
                isInclusiveTax: invoice.isInclusiveTax,
                currencyCode: invoice.currencyCode,
            });
        };
        this.entries = (invoice) => {
            return this.item(invoice.entries, new ItemEntry_transformer_1.ItemEntryTransformer(), {
                currencyCode: invoice.currencyCode,
            });
        };
        this.attachments = (invoice) => {
            return this.item(invoice.attachments, new Attachment_transformer_1.AttachmentTransformer());
        };
    }
}
exports.SaleInvoiceTransformer = SaleInvoiceTransformer;
//# sourceMappingURL=SaleInvoice.transformer.js.map