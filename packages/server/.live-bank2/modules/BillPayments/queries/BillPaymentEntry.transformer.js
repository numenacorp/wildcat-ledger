"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BillPaymentEntryTransformer = void 0;
const Bill_transformer_1 = require("../../Bills/queries/Bill.transformer");
const Transformer_1 = require("../../Transformer/Transformer");
class BillPaymentEntryTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return ['paymentAmountFormatted', 'bill'];
        };
        this.bill = (entry) => {
            return this.item(entry.bill, new Bill_transformer_1.BillTransformer());
        };
    }
    paymentAmountFormatted(entry) {
        return this.formatNumber(entry.paymentAmount, { money: false });
    }
}
exports.BillPaymentEntryTransformer = BillPaymentEntryTransformer;
//# sourceMappingURL=BillPaymentEntry.transformer.js.map