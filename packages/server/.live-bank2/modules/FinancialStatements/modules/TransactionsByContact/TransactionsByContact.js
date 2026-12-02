"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionsByContact = void 0;
const lodash_1 = require("lodash");
const FinancialSheet_1 = require("../../common/FinancialSheet");
const all_conditions_passed_1 = require("../../../../utils/all-conditions-passed");
class TransactionsByContact extends FinancialSheet_1.FinancialSheet {
    constructor() {
        super(...arguments);
        this.filterContactByNoneTransaction = (transactionsByContact) => {
            return transactionsByContact.transactions.length > 0;
        };
        this.filterContactNoneZero = (transactionsByContact) => {
            return transactionsByContact.closingBalance.amount !== 0;
        };
        this.contactNodeFilter = (node) => {
            const { noneTransactions, noneZero } = this.filter;
            const condsPairFilters = [
                [noneTransactions, this.filterContactByNoneTransaction],
                [noneZero, this.filterContactNoneZero],
            ];
            return (0, all_conditions_passed_1.allPassedConditionsPass)(condsPairFilters)(node);
        };
        this.contactsFilter = (nodes) => {
            return nodes.filter(this.contactNodeFilter);
        };
    }
    contactTransactionMapper(entry) {
        const account = this.repository.accountsGraph.getNodeData(entry.accountId);
        const currencyCode = this.baseCurrency;
        return {
            credit: this.getContactAmount(entry.credit, currencyCode),
            debit: this.getContactAmount(entry.debit, currencyCode),
            accountName: account.name,
            currencyCode: this.baseCurrency,
            transactionNumber: entry.transactionNumber,
            transactionType: '',
            date: entry.date,
            createdAt: entry.createdAt,
        };
    }
    contactTransactionRunningBalance(openingBalance, accountNormal, transactions) {
        let _openingBalance = openingBalance;
        return transactions.map((transaction) => {
            _openingBalance +=
                accountNormal === 'debit'
                    ? transaction.debit.amount
                    : -1 * transaction.debit.amount;
            _openingBalance +=
                accountNormal === 'credit'
                    ? transaction.credit.amount
                    : -1 * transaction.credit.amount;
            const runningBalance = this.getTotalAmountMeta(_openingBalance, transaction.currencyCode);
            return { ...transaction, runningBalance };
        });
    }
    getContactClosingBalance(customerTransactions, contactNormal, openingBalance) {
        const closingBalance = openingBalance;
        const totalCredit = (0, lodash_1.sumBy)(customerTransactions, 'credit.amount');
        const totalDebit = (0, lodash_1.sumBy)(customerTransactions, 'debit.amount');
        const total = contactNormal === 'debit'
            ? totalDebit - totalCredit
            : totalCredit - totalDebit;
        return closingBalance + total;
    }
    getContactOpeningBalance(customerId) {
        const openingBalanceLedger = this.repository.ledger
            .whereContactId(customerId)
            .whereToDate(this.filter.fromDate);
        const openingBalance = openingBalanceLedger.getClosingBalance();
        return (0, lodash_1.defaultTo)(openingBalance, 0);
    }
    getContactAmount(amount, currencyCode) {
        return {
            amount,
            formattedAmount: this.formatNumber(amount, { currencyCode }),
            currencyCode,
        };
    }
    getTotalAmountMeta(amount, currencyCode) {
        return {
            amount,
            formattedAmount: this.formatTotalNumber(amount, { currencyCode }),
            currencyCode,
        };
    }
}
exports.TransactionsByContact = TransactionsByContact;
//# sourceMappingURL=TransactionsByContact.js.map