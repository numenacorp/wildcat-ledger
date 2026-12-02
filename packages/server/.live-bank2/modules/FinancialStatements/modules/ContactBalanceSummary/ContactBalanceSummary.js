"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContactBalanceSummaryReport = void 0;
const lodash_1 = require("lodash");
const function_1 = require("fp-ts/function");
const fp_1 = require("../../../../common/fp");
const FinancialSheet_1 = require("../../common/FinancialSheet");
const all_conditions_passed_1 = require("../../../../utils/all-conditions-passed");
class ContactBalanceSummaryReport extends FinancialSheet_1.FinancialSheet {
    constructor() {
        super(...arguments);
        this.getContactPercentageOfColumn = (customerBalance, totalBalance) => {
            return totalBalance / customerBalance;
        };
        this.getContactsTotal = (contacts) => {
            return (0, lodash_1.sumBy)(contacts, (contact) => contact.total.amount);
        };
        this.assocTotalPercentageOfColumn = (node) => {
            return (0, fp_1.assoc)('percentageOfColumn', this.getPercentageMeta(1), node);
        };
        this.getContactsTotalSection = (contacts) => {
            const customersTotal = this.getContactsTotal(contacts);
            const node = {
                total: this.getTotalFormat(customersTotal),
            };
            return (0, fp_1.when)((0, function_1.constant)(this.filter.percentageColumn), this.assocTotalPercentageOfColumn)(node);
        };
        this.contactCamparsionPercentageOfColumnMapper = (total, contact) => {
            const amount = this.getContactPercentageOfColumn(total, contact.total.amount);
            return {
                ...contact,
                percentageOfColumn: this.getPercentageMeta(amount),
            };
        };
        this.contactCamparsionPercentageOfColumn = (contacts) => {
            const customersTotal = this.getContactsTotal(contacts);
            return contacts.map((contact) => this.contactCamparsionPercentageOfColumnMapper(customersTotal, contact));
        };
        this.getContactTotalFormat = (amount) => {
            return {
                amount,
                formattedAmount: this.formatNumber(amount, { money: true }),
                currencyCode: this.baseCurrency,
            };
        };
        this.getTotalFormat = (amount) => {
            return {
                amount,
                formattedAmount: this.formatTotalNumber(amount, { money: true }),
                currencyCode: this.baseCurrency,
            };
        };
        this.getPercentageMeta = (amount) => {
            return {
                amount,
                formattedAmount: this.formatPercentage(amount),
            };
        };
        this.filterContactNoneTransactions = (contact) => {
            const entries = this.ledger.whereContactId(contact.id).getEntries();
            return !(0, lodash_1.isEmpty)(entries);
        };
        this.filterContactNoneZero = (node) => {
            return node.total.amount !== 0;
        };
        this.contactNodeFilter = (contact) => {
            const { noneTransactions, noneZero } = this.filter;
            const condsPairFilters = [
                [noneTransactions, this.filterContactNoneTransactions],
                [noneZero, this.filterContactNoneZero],
            ];
            return (0, all_conditions_passed_1.allPassedConditionsPass)(condsPairFilters)(contact);
        };
        this.contactsFilter = (nodes) => {
            return nodes.filter(this.contactNodeFilter);
        };
    }
}
exports.ContactBalanceSummaryReport = ContactBalanceSummaryReport;
//# sourceMappingURL=ContactBalanceSummary.js.map