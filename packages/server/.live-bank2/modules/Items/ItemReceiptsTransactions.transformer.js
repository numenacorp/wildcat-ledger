"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemReceiptTransactionTransformer = void 0;
const Transformer_1 = require("../Transformer/Transformer");
class ItemReceiptTransactionTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'formattedAmount',
                'formattedReceiptDate',
                'formattedRate',
                'formattedQuantity',
            ];
        };
        this.formattedReceiptDate = (entry) => {
            return this.formatDate(entry.receipt.receiptDate);
        };
        this.formattedQuantity = (entry) => {
            return entry.quantity;
        };
        this.formattedRate = (entry) => {
            return this.formatNumber(entry.rate, {
                currencyCode: entry.receipt.currencyCode,
            });
        };
        this.transform = (entry) => {
            return {
                receiptId: entry.receipt.id,
                receipNumber: entry.receipt.receiptNumber,
                referenceNumber: entry.receipt.referenceNo,
                receiptDate: entry.receipt.receiptDate,
                formattedReceiptDate: entry.formattedReceiptDate,
                amount: entry.amount,
                formattedAmount: entry.formattedAmount,
                quantity: entry.quantity,
                formattedQuantity: entry.formattedQuantity,
                rate: entry.rate,
                formattedRate: entry.formattedRate,
                customerDisplayName: entry.receipt.customer.displayName,
                customerCurrencyCode: entry.receipt.customer.currencyCode,
            };
        };
    }
    formattedAmount(item) {
        return this.formatNumber(item.amount, {
            currencyCode: item.receipt.currencyCode,
        });
    }
}
exports.ItemReceiptTransactionTransformer = ItemReceiptTransactionTransformer;
//# sourceMappingURL=ItemReceiptsTransactions.transformer.js.map