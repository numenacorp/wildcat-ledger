"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetBankRulesTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
const utils_1 = require("../../BankingTransactions/utils");
class GetBankRulesTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'assignAccountName',
                'assignCategoryFormatted',
                'conditionsFormatted',
            ];
        };
    }
    assignAccountName(bankRule) {
        return bankRule.assignAccount.name;
    }
    assignCategoryFormatted(bankRule) {
        const translationKey = (0, utils_1.getCashflowTransactionFormattedType)(bankRule.assignCategory);
        return translationKey
            ? this.context.i18n.t(translationKey)
            : bankRule.assignCategory;
    }
    conditionsFormatted(bankRule) {
        return bankRule.conditions
            .map((condition) => {
            const defaultField = condition.field.charAt(0).toUpperCase() + condition.field.slice(1);
            const field = this.context.i18n.t(`bank_rule.conditions.field.${condition.field}`, { defaultValue: defaultField });
            const comparator = this.context.i18n.t(`bank_rule.conditions.comparator.${condition.comparator}`, { defaultValue: condition.comparator });
            return `${field} ${comparator} ${condition.value}`;
        })
            .join(this.context.i18n.t(bankRule.conditionsType === 'and'
            ? 'bank_rule.conditions.and'
            : 'bank_rule.conditions.or'));
    }
}
exports.GetBankRulesTransformer = GetBankRulesTransformer;
//# sourceMappingURL=GetBankRulesTransformer.js.map