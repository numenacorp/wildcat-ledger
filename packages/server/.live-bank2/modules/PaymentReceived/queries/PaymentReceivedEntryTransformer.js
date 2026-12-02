"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentReceivedEntryTransfromer = void 0;
const SaleInvoice_transformer_1 = require("../../SaleInvoices/queries/SaleInvoice.transformer");
const Transformer_1 = require("../../Transformer/Transformer");
class PaymentReceivedEntryTransfromer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return ['paymentAmountFormatted', 'invoice'];
        };
    }
    paymentAmountFormatted(entry) {
        return this.formatNumber(entry.paymentAmount, { money: false });
    }
    invoice(entry) {
        return this.item(entry.invoice, new SaleInvoice_transformer_1.SaleInvoiceTransformer());
    }
}
exports.PaymentReceivedEntryTransfromer = PaymentReceivedEntryTransfromer;
//# sourceMappingURL=PaymentReceivedEntryTransformer.js.map