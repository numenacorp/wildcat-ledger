"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VendorCreditToApplyBillTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class VendorCreditToApplyBillTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'formattedBillDate',
                'formattedDueDate',
                'formattedAmount',
                'formattedDueAmount',
                'formattedPaymentAmount',
            ];
        };
        this.formattedBillDate = (bill) => {
            return this.formatDate(bill.billDate);
        };
        this.formattedDueDate = (bill) => {
            return this.formatDate(bill.dueDate);
        };
        this.formattedAmount = (bill) => {
            return this.formatNumber(bill.amount, {
                currencyCode: bill.currencyCode,
            });
        };
        this.formattedDueAmount = (bill) => {
            return this.formatNumber(bill.dueAmount, {
                currencyCode: bill.currencyCode,
            });
        };
        this.formattedPaymentAmount = (bill) => {
            return this.formatNumber(bill.paymentAmount, {
                currencyCode: bill.currencyCode,
            });
        };
    }
}
exports.VendorCreditToApplyBillTransformer = VendorCreditToApplyBillTransformer;
//# sourceMappingURL=VendorCreditToApplyBillTransformer.js.map