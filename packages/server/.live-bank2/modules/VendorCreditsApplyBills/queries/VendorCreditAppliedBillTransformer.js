"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VendorCreditAppliedBillTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class VendorCreditAppliedBillTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'formattedAmount',
                'vendorCreditNumber',
                'vendorCreditDate',
                'billNumber',
                'billReferenceNo',
                'formattedVendorCreditDate',
                'formattedBillDate',
            ];
        };
        this.excludeAttributes = () => {
            return ['bill', 'vendorCredit'];
        };
        this.formattedAmount = (item) => {
            return this.formatNumber(item.amount, {
                currencyCode: item.vendorCredit.currencyCode,
            });
        };
        this.vendorCreditNumber = (item) => {
            return item.vendorCredit.vendorCreditNumber;
        };
        this.vendorCreditDate = (item) => {
            return item.vendorCredit.vendorCreditDate;
        };
        this.formattedVendorCreditDate = (item) => {
            return this.formatDate(item.vendorCredit.vendorCreditDate);
        };
        this.billNumber = (item) => {
            return item.bill.billNo;
        };
        this.billReferenceNo = (item) => {
            return item.bill.referenceNo;
        };
        this.BillDate = (item) => {
            return item.bill.billDate;
        };
        this.formattedBillDate = (item) => {
            return this.formatDate(item.bill.billDate);
        };
    }
}
exports.VendorCreditAppliedBillTransformer = VendorCreditAppliedBillTransformer;
//# sourceMappingURL=VendorCreditAppliedBillTransformer.js.map