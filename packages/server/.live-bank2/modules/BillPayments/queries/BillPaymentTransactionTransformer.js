"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BillPaymentTransactionTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class BillPaymentTransactionTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return ['formattedPaymentAmount', 'formattedPaymentDate'];
        };
        this.formattedPaymentAmount = (entry) => {
            return this.formatNumber(entry.paymentAmount, {
                currencyCode: entry.payment.currencyCode,
            });
        };
        this.formattedPaymentDate = (entry) => {
            return this.formatDate(entry.payment.paymentDate);
        };
        this.transform = (entry) => {
            return {
                billId: entry.billId,
                billPaymentId: entry.billPaymentId,
                paymentDate: entry.payment.paymentDate,
                formattedPaymentDate: entry.formattedPaymentDate,
                paymentAmount: entry.paymentAmount,
                formattedPaymentAmount: entry.formattedPaymentAmount,
                currencyCode: entry.payment.currencyCode,
                paymentNumber: entry.payment.paymentNumber,
                paymentReferenceNo: entry.payment.reference,
                billNumber: entry.bill.billNumber,
                billReferenceNo: entry.bill.referenceNo,
                paymentAccountId: entry.payment.paymentAccountId,
                paymentAccountName: entry.payment.paymentAccount.name,
                paymentAccountSlug: entry.payment.paymentAccount.slug,
            };
        };
    }
}
exports.BillPaymentTransactionTransformer = BillPaymentTransactionTransformer;
//# sourceMappingURL=BillPaymentTransactionTransformer.js.map