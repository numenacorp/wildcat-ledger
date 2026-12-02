"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetSaleReceiptMailStateTransformer = void 0;
const Discount_1 = require("../../../common/types/Discount");
const ItemEntry_transformer_1 = require("../../TransactionItemEntry/ItemEntry.transformer");
const Transformer_1 = require("../../Transformer/Transformer");
class GetSaleReceiptMailStateTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.excludeAttributes = () => {
            return ['*'];
        };
        this.includeAttributes = () => {
            return [
                'companyName',
                'companyLogoUri',
                'primaryColor',
                'customerName',
                'total',
                'totalFormatted',
                'subtotal',
                'subtotalFormatted',
                'receiptDate',
                'receiptDateFormatted',
                'closedAtDate',
                'closedAtDateFormatted',
                'receiptNumber',
                'discountAmount',
                'discountAmountFormatted',
                'discountPercentage',
                'discountPercentageFormatted',
                'discountLabel',
                'adjustment',
                'adjustmentFormatted',
                'entries',
            ];
        };
        this.customerName = (receipt) => {
            return receipt.customer.displayName;
        };
        this.companyName = () => {
            return this.context.organization.name;
        };
        this.companyLogoUri = (receipt) => {
            return receipt.pdfTemplate?.companyLogoUri;
        };
        this.primaryColor = (receipt) => {
            return receipt.pdfTemplate?.attributes?.primaryColor;
        };
        this.total = (receipt) => {
            return receipt.amount;
        };
        this.totalFormatted = (receipt) => {
            return this.formatMoney(receipt.amount, {
                currencyCode: receipt.currencyCode,
            });
        };
        this.subtotal = (receipt) => {
            return receipt.amount;
        };
        this.subtotalFormatted = (receipt) => {
            return this.formatMoney(receipt.amount, {
                currencyCode: receipt.currencyCode,
            });
        };
        this.receiptDate = (receipt) => {
            return receipt.receiptDate;
        };
        this.receiptDateFormatted = (receipt) => {
            return this.formatDate(receipt.receiptDate);
        };
        this.discountPercentageFormatted = (receipt) => {
            return receipt.discountPercentage ? `${receipt.discountPercentage}%` : '';
        };
        this.closedAtDate = (receipt) => {
            return receipt.closedAt;
        };
        this.closedAtDateFormatted = (receipt) => {
            return this.formatDate(receipt.closedAt);
        };
        this.entries = (receipt) => {
            return this.item(receipt.entries, new GetSaleReceiptEntryMailStateTransformer(), {
                currencyCode: receipt.currencyCode,
            });
        };
        this.transform = (object) => {
            return {
                ...this.options.mailOptions,
                ...object,
            };
        };
    }
    discountLabel(receipt) {
        return receipt.discountType === Discount_1.DiscountType.Percentage
            ? this.context.i18n.t('receipt.mail.discount_with_percentage', {
                args: { percentage: this.discountPercentageFormatted(receipt) },
            })
            : this.context.i18n.t('receipt.mail.discount');
    }
}
exports.GetSaleReceiptMailStateTransformer = GetSaleReceiptMailStateTransformer;
class GetSaleReceiptEntryMailStateTransformer extends ItemEntry_transformer_1.ItemEntryTransformer {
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
//# sourceMappingURL=GetSaleReceiptMailState.transformer.js.map