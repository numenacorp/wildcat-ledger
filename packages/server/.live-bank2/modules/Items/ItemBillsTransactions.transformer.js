"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemBillTransactionTransformer = void 0;
const Transformer_1 = require("../Transformer/Transformer");
class ItemBillTransactionTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'formattedAmount',
                'formattedBillDate',
                'formattedRate',
                'formattedQuantity',
            ];
        };
        this.formattedBillDate = (entry) => {
            return this.formatDate(entry.bill.billDate);
        };
        this.formattedQuantity = (entry) => {
            return entry.quantity;
        };
        this.formattedRate = (entry) => {
            return this.formatNumber(entry.rate, {
                currencyCode: entry.bill.currencyCode,
            });
        };
        this.formattedBillDueDate = (entry) => {
            return this.formatDate(entry.bill.dueDate);
        };
        this.transform = (entry) => {
            return {
                billId: entry.bill.id,
                billNumber: entry.bill.billNumber,
                referenceNumber: entry.bill.referenceNo,
                billDate: entry.bill.billDate,
                formattedBillDate: entry.formattedBillDate,
                billDueDate: entry.bill.dueDate,
                formattedBillDueDate: entry.formattedBillDueDate,
                amount: entry.amount,
                formattedAmount: entry.formattedAmount,
                quantity: entry.quantity,
                formattedQuantity: entry.formattedQuantity,
                rate: entry.rate,
                formattedRate: entry.formattedRate,
                vendorDisplayName: entry.bill.vendor.displayName,
                vendorCurrencyCode: entry.bill.vendor.currencyCode,
            };
        };
    }
    formattedAmount(item) {
        return this.formatNumber(item.amount, {
            currencyCode: item.bill.currencyCode,
        });
    }
}
exports.ItemBillTransactionTransformer = ItemBillTransactionTransformer;
//# sourceMappingURL=ItemBillsTransactions.transformer.js.map