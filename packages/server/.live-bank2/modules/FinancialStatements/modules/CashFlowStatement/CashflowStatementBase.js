"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CashflowStatementBase = void 0;
const function_1 = require("fp-ts/function");
const lodash_1 = require("lodash");
const fp_1 = require("../../../../common/fp");
const FinancialSheet_1 = require("../../common/FinancialSheet");
class CashflowStatementBase extends FinancialSheet_1.FinancialSheet {
    constructor() {
        super(...arguments);
        this.getAccountsIdsByType = (accountType) => {
            const expenseAccounts = this.accountsByRootType.get(accountType);
            const expenseAccountsIds = (0, lodash_1.map)(expenseAccounts, 'id');
            return expenseAccountsIds;
        };
        this.isDisplayColumnsBy = (displayColumnsBy) => {
            return this.query.displayColumnsType === displayColumnsBy;
        };
        this.amountAdjustment = (direction, amount) => {
            return (0, fp_1.when)((0, function_1.constant)(direction === 'mines'), (value) => value * -1)(amount);
        };
    }
}
exports.CashflowStatementBase = CashflowStatementBase;
//# sourceMappingURL=CashflowStatementBase.js.map