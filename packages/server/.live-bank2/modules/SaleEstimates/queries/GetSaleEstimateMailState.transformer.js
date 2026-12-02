"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetSaleEstimateMailStateTransformer = void 0;
const ItemEntry_transformer_1 = require("../../TransactionItemEntry/ItemEntry.transformer");
const SaleEstimate_transformer_1 = require("./SaleEstimate.transformer");
class GetSaleEstimateMailStateTransformer extends SaleEstimate_transformer_1.SaleEstimateTransfromer {
    constructor() {
        super(...arguments);
        this.excludeAttributes = () => {
            return ['*'];
        };
        this.includeAttributes = () => {
            return [
                'estimateDate',
                'estimateDateFormatted',
                'expirationDate',
                'expirationDateFormatted',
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
                'adjustmentLabel',
                'estimateNumber',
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
            return invoice.pdfTemplate?.companyLogoUri || null;
        };
        this.primaryColor = (invoice) => {
            return invoice.pdfTemplate?.attributes?.primaryColor || null;
        };
        this.estimateDateFormatted = (estimate) => {
            return this.formattedEstimateDate(estimate);
        };
        this.expirationDateFormatted = (estimate) => {
            return this.formattedExpirationDate(estimate);
        };
        this.subtotalFormatted = (estimate) => {
            return this.formattedSubtotal(estimate);
        };
        this.entries = (invoice) => {
            return this.item(invoice.entries, new GetSaleEstimateMailStateEntryTransformer(), {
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
    total(estimate) {
        return estimate.amount;
    }
    subtotal(estimate) {
        return estimate.amount;
    }
    discountLabel(estimate) {
        return estimate.discountType === 'percentage'
            ? this.context.i18n.t('estimate.mail.discount_with_percentage', {
                args: { percentage: this.discountPercentageFormatted(estimate) },
            })
            : this.context.i18n.t('estimate.mail.discount');
    }
}
exports.GetSaleEstimateMailStateTransformer = GetSaleEstimateMailStateTransformer;
class GetSaleEstimateMailStateEntryTransformer extends ItemEntry_transformer_1.ItemEntryTransformer {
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
                'unitPrice',
                'unitPriceFormatted',
                'total',
                'totalFormatted',
            ];
        };
    }
}
//# sourceMappingURL=GetSaleEstimateMailState.transformer.js.map