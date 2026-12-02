"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BalanceSheetDatePeriods = void 0;
const function_1 = require("fp-ts/function");
const fp_1 = require("../../../../common/fp");
const lodash_1 = require("lodash");
const FinancialDatePeriods_1 = require("../../common/FinancialDatePeriods");
const BalanceSheetDatePeriods = (Base) => class BalanceSheetDatePeriods extends (0, function_1.flow)(FinancialDatePeriods_1.FinancialDatePeriods)(Base) {
    constructor() {
        super(...arguments);
        this.getReportNodeDatePeriods = (node, callback) => {
            return this.getNodeDatePeriods(this.query.fromDate, this.query.toDate, this.query.displayColumnsBy, node, callback);
        };
        this.getDatePeriodTotalMeta = (total, fromDate, toDate, overrideSettings = {}) => {
            return this.getDatePeriodMeta(total, fromDate, toDate, {
                money: true,
                ...overrideSettings,
            });
        };
        this.getAccountDatePeriodTotal = (accountId, toDate) => {
            const accountIds = this.repository.getAccountsIdsIncludingChildren(accountId);
            const periodTotalBetween = this.repository.periodsAccountsLedger
                .whereAccountsIds(accountIds)
                .whereToDate(toDate)
                .getClosingBalance();
            const periodOpening = this.repository.periodsOpeningAccountLedger
                .whereAccountsIds(accountIds)
                .getClosingBalance();
            return periodOpening + periodTotalBetween;
        };
        this.getAccountNodeDatePeriod = (node, fromDate, toDate) => {
            const periodTotal = this.getAccountDatePeriodTotal(node.id, toDate);
            return this.getDatePeriodTotalMeta(periodTotal, fromDate, toDate);
        };
        this.getAccountsNodeDatePeriods = (node) => {
            return this.getReportNodeDatePeriods(node, this.getAccountNodeDatePeriod);
        };
        this.assocAccountNodeDatePeriods = (node) => {
            const datePeriods = this.getAccountsNodeDatePeriods(node);
            return (0, fp_1.assoc)('horizontalTotals', datePeriods, node);
        };
        this.getAggregateDatePeriodIndexTotal = (node, index) => {
            return (0, lodash_1.sumBy)(node.children, `horizontalTotals[${index}].total.amount`);
        };
        this.getAggregateNodeDatePeriod = (node, fromDate, toDate, index) => {
            const periodTotal = this.getAggregateDatePeriodIndexTotal(node, index);
            return this.getDatePeriodTotalMeta(periodTotal, fromDate, toDate);
        };
        this.getAggregateNodeDatePeriods = (node) => {
            return this.getReportNodeDatePeriods(node, this.getAggregateNodeDatePeriod);
        };
        this.assocAggregateNodeDatePeriods = (node) => {
            const datePeriods = this.getAggregateNodeDatePeriods(node);
            return (0, fp_1.assoc)('horizontalTotals', datePeriods, node);
        };
        this.assocAccountsNodeDatePeriods = (node) => {
            return this.assocAggregateNodeDatePeriods(node);
        };
    }
    get datePeriods() {
        return this.getDateRanges(this.query.fromDate, this.query.toDate, this.query.displayColumnsBy);
    }
};
exports.BalanceSheetDatePeriods = BalanceSheetDatePeriods;
//# sourceMappingURL=BalanceSheetDatePeriods.js.map