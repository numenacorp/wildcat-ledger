"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecurringInvoiceTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
const ItemEntry_transformer_1 = require("../../TransactionItemEntry/ItemEntry.transformer");
class RecurringInvoiceTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'startDateFormatted',
                'endDateFormatted',
                'nextInvoiceDateFormatted',
                'lastInvoiceDateFormatted',
                'createdAtFormatted',
                'subtotalFormatted',
                'taxAmountFormatted',
                'discountAmountFormatted',
                'adjustmentFormatted',
                'totalFormatted',
                'entries',
            ];
        };
        this.startDateFormatted = (recurringInvoice) => {
            return this.formatDate(recurringInvoice.startDate);
        };
        this.endDateFormatted = (recurringInvoice) => {
            return this.formatDate(recurringInvoice.endDate);
        };
        this.nextInvoiceDateFormatted = (recurringInvoice) => {
            return this.formatDate(recurringInvoice.nextInvoiceDate);
        };
        this.lastInvoiceDateFormatted = (recurringInvoice) => {
            return this.formatDate(recurringInvoice.lastInvoiceDate);
        };
        this.createdAtFormatted = (recurringInvoice) => {
            return this.formatDate(recurringInvoice.createdAt);
        };
        this.subtotalFormatted = (recurringInvoice) => {
            return this.formatNumber(recurringInvoice.subtotal, {
                currencyCode: recurringInvoice.currencyCode,
            });
        };
        this.taxAmountFormatted = (recurringInvoice) => {
            return this.formatNumber(recurringInvoice.taxAmount, {
                currencyCode: recurringInvoice.currencyCode,
            });
        };
        this.discountAmountFormatted = (recurringInvoice) => {
            return this.formatNumber(recurringInvoice.discountAmount, {
                currencyCode: recurringInvoice.currencyCode,
            });
        };
        this.adjustmentFormatted = (recurringInvoice) => {
            return this.formatNumber(recurringInvoice.adjustment, {
                currencyCode: recurringInvoice.currencyCode,
            });
        };
        this.totalFormatted = (recurringInvoice) => {
            return this.formatNumber(recurringInvoice.total, {
                currencyCode: recurringInvoice.currencyCode,
            });
        };
        this.entries = (recurringInvoice) => {
            return this.item(recurringInvoice.entries, new ItemEntry_transformer_1.ItemEntryTransformer(), {
                currencyCode: recurringInvoice.currencyCode,
            });
        };
    }
}
exports.RecurringInvoiceTransformer = RecurringInvoiceTransformer;
//# sourceMappingURL=RecurringInvoice.transformer.js.map