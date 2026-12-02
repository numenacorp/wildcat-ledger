"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RefundCreditNoteTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class RefundCreditNoteTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return ['formattedAmount', 'formattedDate'];
        };
        this.formattedAmount = (item) => {
            return this.formatNumber(item.amount, {
                currencyCode: item.currencyCode,
            });
        };
        this.formattedDate = (item) => {
            return this.formatDate(item.date);
        };
    }
}
exports.RefundCreditNoteTransformer = RefundCreditNoteTransformer;
//# sourceMappingURL=RefundCreditNoteTransformer.js.map