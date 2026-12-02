"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemEstimateTransactionTransformer = void 0;
const Transformer_1 = require("../Transformer/Transformer");
class ItemEstimateTransactionTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'formattedAmount',
                'formattedEstimateDate',
                'formattedRate',
                'formattedQuantity',
            ];
        };
        this.formattedEstimateDate = (entry) => {
            return this.formatDate(entry.estimate.estimateDate);
        };
        this.formattedQuantity = (entry) => {
            return entry.quantity;
        };
        this.formattedRate = (entry) => {
            return this.formatNumber(entry.rate, {
                currencyCode: entry.estimate.currencyCode,
            });
        };
        this.transform = (entry) => {
            return {
                estimateId: entry.estimate.id,
                estimateNumber: entry.estimate.estimateNumber,
                referenceNumber: entry.estimate.referenceNo,
                estimateDate: entry.estimate.estimateDate,
                formattedEstimateDate: entry.formattedEstimateDate,
                amount: entry.amount,
                formattedAmount: entry.formattedAmount,
                quantity: entry.quantity,
                formattedQuantity: entry.formattedQuantity,
                rate: entry.rate,
                formattedRate: entry.formattedRate,
                customerDisplayName: entry.estimate.customer.displayName,
                customerCurrencyCode: entry.estimate.customer.currencyCode,
            };
        };
    }
    formattedAmount(item) {
        return this.formatNumber(item.amount, {
            currencyCode: item.estimate.currencyCode,
        });
    }
}
exports.ItemEstimateTransactionTransformer = ItemEstimateTransactionTransformer;
//# sourceMappingURL=ItemEstimatesTransaction.transformer.js.map