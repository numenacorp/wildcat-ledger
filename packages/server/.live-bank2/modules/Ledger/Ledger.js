"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Ledger = exports.isEntryAffectingBalance = void 0;
const moment = require("moment");
const lodash_1 = require("lodash");
const AccountingBasis_1 = require("../../common/types/AccountingBasis");
const isEntryAffectingBalance = (entry) => {
    return entry.basis !== AccountingBasis_1.AccountingBasis.Cash;
};
exports.isEntryAffectingBalance = isEntryAffectingBalance;
class Ledger {
    constructor(entries) {
        this.getAccountsIds = () => {
            return (0, lodash_1.uniqBy)(this.entries, 'accountId').map((e) => e.accountId);
        };
        this.getContactsIds = () => {
            return (0, lodash_1.uniqBy)(this.entries, 'contactId')
                .filter((e) => e.contactId)
                .map((e) => e.contactId);
        };
        this.reverse = () => {
            const newEntries = this.entries.map((e) => {
                const credit = e.debit;
                const debit = e.credit;
                return { ...e, credit, debit };
            });
            return new Ledger(newEntries);
        };
        this.entries = entries;
    }
    filter(callback) {
        const entries = this.entries.filter(callback);
        return new Ledger(entries);
    }
    getEntries() {
        return this.entries;
    }
    whereContactId(contactId) {
        return this.filter((entry) => entry.contactId === contactId);
    }
    whereAccountId(accountId) {
        return this.filter((entry) => entry.accountId === accountId);
    }
    whereAccountsIds(accountIds) {
        return this.filter((entry) => accountIds.indexOf(entry.accountId) !== -1);
    }
    whereFromDate(fromDate) {
        const fromDateParsed = moment(fromDate);
        return this.filter((entry) => fromDateParsed.isBefore(entry.date) ||
            fromDateParsed.isSame(entry.date));
    }
    whereToDate(toDate) {
        const toDateParsed = moment(toDate);
        return this.filter((entry) => toDateParsed.isAfter(entry.date) || toDateParsed.isSame(entry.date));
    }
    whereCurrencyCode(currencyCode) {
        return this.filter((entry) => entry.currencyCode === currencyCode);
    }
    whereBranch(branchId) {
        return this.filter((entry) => entry.branchId === branchId);
    }
    whereProject(projectId) {
        return this.filter((entry) => entry.projectId === projectId);
    }
    whereItem(itemId) {
        return this.filter((entry) => entry.itemId === itemId);
    }
    getClosingBalance() {
        let closingBalance = 0;
        this.entries.forEach((entry) => {
            if (entry.accountNormal === 'credit') {
                closingBalance += entry.credit - entry.debit;
            }
            else if (entry.accountNormal === 'debit') {
                closingBalance += entry.debit - entry.credit;
            }
        });
        return closingBalance;
    }
    getClosingCredit() {
        return (0, lodash_1.sumBy)(this.entries, 'credit');
    }
    getClosingDebit() {
        return (0, lodash_1.sumBy)(this.entries, 'debit');
    }
    getForeignClosingBalance() {
        let closingBalance = 0;
        this.entries.forEach((entry) => {
            const exchangeRate = entry.exchangeRate || 1;
            if (entry.accountNormal === 'credit') {
                closingBalance += (entry.credit - entry.debit) / exchangeRate;
            }
            else if (entry.accountNormal === 'debit') {
                closingBalance += (entry.debit - entry.credit) / exchangeRate;
            }
        });
        return closingBalance;
    }
    isEmpty() {
        return this.entries.length === 0;
    }
    static mappingTransactions(entries) {
        return entries.map(this.mapTransaction);
    }
    static mapTransaction(entry) {
        return {
            credit: (0, lodash_1.defaultTo)(entry.credit, 0),
            debit: (0, lodash_1.defaultTo)(entry.debit, 0),
            exchangeRate: entry.exchangeRate,
            currencyCode: entry.currencyCode,
            accountNormal: entry.account.accountNormal,
            accountId: entry.accountId,
            contactId: entry.contactId,
            date: entry.date,
            transactionId: entry.referenceId,
            transactionType: entry.referenceType,
            transactionSubType: entry.transactionType,
            transactionNumber: entry.transactionNumber,
            referenceNumber: entry.referenceNumber,
            index: entry.index,
            indexGroup: entry.indexGroup,
            entryId: entry.id,
            branchId: entry.branchId,
            projectId: entry.projectId,
            taxRateId: entry.taxRateId,
            taxRate: entry.taxRate,
            note: entry.note,
            basis: entry.basis ?? null,
        };
    }
    static fromTransactions(transactions) {
        const entries = Ledger.mappingTransactions(transactions);
        return new Ledger(entries);
    }
    static getAmount(credit, debit, normal) {
        return normal === 'credit' ? credit - debit : debit - credit;
    }
}
exports.Ledger = Ledger;
//# sourceMappingURL=Ledger.js.map