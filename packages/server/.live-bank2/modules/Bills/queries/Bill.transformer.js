"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BillTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
const ItemEntry_transformer_1 = require("../../TransactionItemEntry/ItemEntry.transformer");
const Attachment_transformer_1 = require("../../Attachments/Attachment.transformer");
const SaleInvoiceTaxEntry_transformer_1 = require("../../SaleInvoices/queries/SaleInvoiceTaxEntry.transformer");
class BillTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'formattedBillDate',
                'formattedDueDate',
                'formattedCreatedAt',
                'formattedAmount',
                'formattedPaymentAmount',
                'formattedBalance',
                'formattedDueAmount',
                'formattedExchangeRate',
                'subtotalFormatted',
                'subtotalLocalFormatted',
                'subtotalExcludingTaxFormatted',
                'taxAmountWithheldLocalFormatted',
                'discountAmountFormatted',
                'discountPercentageFormatted',
                'adjustmentFormatted',
                'totalFormatted',
                'totalLocalFormatted',
                'taxes',
                'entries',
                'attachments',
                'branch',
            ];
        };
        this.excludeAttributes = () => {
            return ['amount', 'amountLocal', 'localAmount'];
        };
        this.formattedBillDate = (bill) => {
            return this.formatDate(bill.billDate);
        };
        this.formattedDueDate = (bill) => {
            return this.formatDate(bill.dueDate);
        };
        this.formattedCreatedAt = (bill) => {
            return this.formatDate(bill.createdAt);
        };
        this.formattedAmount = (bill) => {
            return this.formatNumber(bill.amount, { currencyCode: bill.currencyCode });
        };
        this.formattedPaymentAmount = (bill) => {
            return this.formatNumber(bill.paymentAmount, {
                currencyCode: bill.currencyCode,
            });
        };
        this.formattedDueAmount = (bill) => {
            return this.formatNumber(bill.dueAmount, {
                currencyCode: bill.currencyCode,
                money: true,
            });
        };
        this.formattedBalance = (bill) => {
            return this.formatNumber(bill.balance, { currencyCode: bill.currencyCode });
        };
        this.formattedExchangeRate = (bill) => {
            return this.formatNumber(bill.exchangeRate, {
                currencyCode: this.context.organization.baseCurrency,
            });
        };
        this.subtotalFormatted = (bill) => {
            return this.formatNumber(bill.subtotal, {
                currencyCode: bill.currencyCode,
            });
        };
        this.subtotalLocalFormatted = (bill) => {
            return this.formatNumber(bill.subtotalLocal, {
                currencyCode: this.context.organization.baseCurrency,
            });
        };
        this.subtotalExcludingTaxFormatted = (bill) => {
            return this.formatNumber(bill.subtotalExcludingTax, {
                currencyCode: bill.currencyCode,
            });
        };
        this.taxAmountWithheldLocalFormatted = (bill) => {
            return this.formatNumber(bill.taxAmountWithheldLocal, {
                currencyCode: this.context.organization.baseCurrency,
            });
        };
        this.totalFormatted = (bill) => {
            return this.formatNumber(bill.total, {
                currencyCode: bill.currencyCode,
                money: true,
            });
        };
        this.totalLocalFormatted = (bill) => {
            return this.formatNumber(bill.totalLocal, {
                currencyCode: this.context.organization.baseCurrency,
            });
        };
        this.discountAmountFormatted = (bill) => {
            return this.formatNumber(bill.discountAmount, {
                currencyCode: bill.currencyCode,
            });
        };
        this.discountPercentageFormatted = (bill) => {
            return bill.discountPercentage ? `${bill.discountPercentage}%` : '';
        };
        this.adjustmentFormatted = (bill) => {
            return this.formatNumber(bill.adjustment, {
                currencyCode: bill.currencyCode,
            });
        };
        this.taxes = (bill) => {
            return this.item(bill.taxes, new SaleInvoiceTaxEntry_transformer_1.SaleInvoiceTaxEntryTransformer(), {
                subtotal: bill.subtotal,
                isInclusiveTax: bill.isInclusiveTax,
                currencyCode: bill.currencyCode,
            });
        };
        this.entries = (bill) => {
            return this.item(bill.entries, new ItemEntry_transformer_1.ItemEntryTransformer(), {
                currencyCode: bill.currencyCode,
            });
        };
        this.attachments = (bill) => {
            return this.item(bill.attachments, new Attachment_transformer_1.AttachmentTransformer());
        };
    }
}
exports.BillTransformer = BillTransformer;
//# sourceMappingURL=Bill.transformer.js.map