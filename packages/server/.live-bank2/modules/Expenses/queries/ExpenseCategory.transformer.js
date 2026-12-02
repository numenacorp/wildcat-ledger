"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExpenseCategoryTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class ExpenseCategoryTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return ['amountFormatted', 'expenseAccount'];
        };
    }
    amountFormatted(category) {
        return this.formatNumber(category.amount, {
            currencyCode: this.context.organization.baseCurrency,
            money: false,
        });
    }
}
exports.ExpenseCategoryTransformer = ExpenseCategoryTransformer;
//# sourceMappingURL=ExpenseCategory.transformer.js.map