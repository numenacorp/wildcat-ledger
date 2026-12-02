"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GeneralLedgerSheet = void 0;
const lodash_1 = require("lodash");
const moment = require("moment");
const function_1 = require("fp-ts/function");
const fp_1 = require("../../../../common/fp");
const _utils_1 = require("./_utils");
const FinancialSheetStructure_1 = require("../../common/FinancialSheetStructure");
const FinancialSheet_1 = require("../../common/FinancialSheet");
const Ledger_1 = require("../../../Ledger/Ledger");
const flat_to_nested_array_1 = require("../../../../utils/flat-to-nested-array");
const utils_1 = require("../../../BankingTransactions/utils");
const Report_types_1 = require("../../types/Report.types");
class GeneralLedgerSheet extends (0, function_1.flow)(FinancialSheetStructure_1.FinancialSheetStructure)(FinancialSheet_1.FinancialSheet) {
    constructor(query, repository, i18n, meta) {
        super();
        this.accountClosingBalanceWithSubaccounts = (accountId) => {
            const depsAccountsIds = this.repository.accountsGraph.dependenciesOf(accountId);
            const openingBalance = this.repository.openingBalanceTransactionsLedger
                .whereAccountsIds([...depsAccountsIds, accountId])
                .getClosingBalance();
            const transactionsBalanceWithSubAccounts = this.repository.transactionsLedger
                .whereAccountsIds([...depsAccountsIds, accountId])
                .getClosingBalance();
            const closingBalance = openingBalance + transactionsBalanceWithSubAccounts;
            return closingBalance;
        };
        this.accountClosingBalanceWithSubaccountsTotal = (accountId) => {
            const amount = this.accountClosingBalanceWithSubaccounts(accountId);
            const formattedAmount = this.formatTotalNumber(amount);
            const currencyCode = this.baseCurrency;
            const date = this.query.toDate;
            return { amount, formattedAmount, currencyCode, date };
        };
        this.isAccountNodeIncludesClosingSubaccounts = (accountId) => {
            if ((0, lodash_1.isEmpty)(this.query.accountsIds)) {
                return true;
            }
            return this.repository.accountNodesIncludeTransactions.includes(accountId);
        };
        this.accountMapper = (account) => {
            const openingBalance = this.accountOpeningBalanceTotal(account.id);
            const transactions = this.accountTransactionsMapper(account, openingBalance.amount);
            const closingBalance = this.accountClosingBalanceTotal(account.id);
            const closingBalanceSubaccounts = this.accountClosingBalanceWithSubaccountsTotal(account.id);
            const initialNode = {
                id: account.id,
                name: account.name,
                code: account.code,
                index: account.index,
                parentAccountId: account.parentAccountId,
                openingBalance,
                transactions,
                closingBalance,
            };
            return (0, fp_1.when)(() => this.isAccountNodeIncludesClosingSubaccounts(account.id), (node) => (0, fp_1.assoc)('closingBalanceSubaccounts', closingBalanceSubaccounts, node))(initialNode);
        };
        this.accountNodesDeepMap = (accounts) => {
            return this.mapNodesDeep(accounts, this.accountMapper);
        };
        this.nestedAccountsNode = (flattenAccounts) => {
            return (0, flat_to_nested_array_1.flatToNestedArray)(flattenAccounts, {
                id: 'id',
                parentId: 'parentAccountId',
            });
        };
        this.filterAccountNodesByTransactionsFilter = (nodes) => {
            return this.filterNodesDeep(nodes, (account) => !(account.transactions.length === 0 && this.query.noneTransactions));
        };
        this.filterAccountNodesByAccountsFilter = (nodes) => {
            return this.filterNodesDeep(nodes, (node) => {
                if ((0, lodash_1.isEmpty)(this.query.accountsIds)) {
                    return true;
                }
                return this.repository.accountNodeInclude?.includes(node.id);
            });
        };
        this.query = query;
        this.numberFormat = this.query.numberFormat;
        this.dateFormat = meta.dateFormat || Report_types_1.DEFAULT_REPORT_META.dateFormat;
        this.repository = repository;
        this.baseCurrency = meta.baseCurrency;
        this.i18n = i18n;
    }
    getEntryRunningBalance(entry, openingBalance, runningBalance) {
        const lastRunningBalance = runningBalance ?? openingBalance;
        const amount = Ledger_1.Ledger.getAmount(entry.credit, entry.debit, entry.accountNormal);
        return (0, _utils_1.calculateRunningBalance)(amount, lastRunningBalance);
    }
    transactionMapper(entry, runningBalance) {
        const contact = this.repository.contactsById.get(entry.contactId);
        const amount = Ledger_1.Ledger.getAmount(entry.credit, entry.debit, entry.accountNormal);
        return {
            id: entry.id,
            date: entry.date,
            dateFormatted: moment(entry.date).format(this.dateFormat),
            referenceType: entry.transactionType,
            referenceId: entry.transactionId,
            transactionNumber: entry.transactionNumber,
            transactionTypeFormatted: this.i18n.t((0, utils_1.getTransactionTypeLabel)(entry.transactionType, entry.transactionSubType)),
            contactName: (0, lodash_1.get)(contact, 'displayName'),
            contactType: (0, lodash_1.get)(contact, 'contactService'),
            transactionType: entry.transactionType,
            index: entry.index,
            note: entry.note,
            credit: entry.credit,
            debit: entry.debit,
            amount,
            runningBalance,
            formattedAmount: this.formatNumber(amount, { excerptZero: false }),
            formattedCredit: this.formatNumber(entry.credit, { excerptZero: false }),
            formattedDebit: this.formatNumber(entry.debit, { excerptZero: false }),
            formattedRunningBalance: this.formatNumber(runningBalance, {
                excerptZero: false,
            }),
            currencyCode: this.baseCurrency,
        };
    }
    accountTransactionsMapper(account, openingBalance) {
        const entries = this.repository.transactionsLedger
            .whereAccountId(account.id)
            .getEntries();
        return entries
            .reduce((prev, current) => {
            const prevEntry = (0, lodash_1.last)(prev);
            const prevRunningBalance = (0, lodash_1.head)(prevEntry);
            const amount = this.getEntryRunningBalance(current, openingBalance, prevRunningBalance);
            return [...prev, [amount, current]];
        }, [])
            .map((entryPair) => {
            const [runningBalance, entry] = entryPair;
            return this.transactionMapper(entry, runningBalance);
        });
    }
    accountOpeningBalance(accountId) {
        return this.repository.openingBalanceTransactionsLedger
            .whereAccountId(accountId)
            .getClosingBalance();
    }
    accountOpeningBalanceTotal(accountId) {
        const amount = this.accountOpeningBalance(accountId);
        const formattedAmount = this.formatTotalNumber(amount);
        const currencyCode = this.baseCurrency;
        const date = this.query.fromDate;
        return { amount, formattedAmount, currencyCode, date };
    }
    accountClosingBalance(accountId) {
        const openingBalance = this.repository.openingBalanceTransactionsLedger
            .whereAccountId(accountId)
            .getClosingBalance();
        const transactionsBalance = this.repository.transactionsLedger
            .whereAccountId(accountId)
            .getClosingBalance();
        return openingBalance + transactionsBalance;
    }
    accountClosingBalanceTotal(accountId) {
        const amount = this.accountClosingBalance(accountId);
        const formattedAmount = this.formatTotalNumber(amount);
        const currencyCode = this.baseCurrency;
        const date = this.query.toDate;
        return { amount, formattedAmount, currencyCode, date };
    }
    accountsWalker(accounts) {
        return (0, function_1.flow)(this.nestedAccountsNode, this.filterAccountNodesByAccountsFilter, (nodes) => (0, lodash_1.defaultTo)(nodes, []), this.accountNodesDeepMap, this.filterAccountNodesByTransactionsFilter, (nodes) => (0, lodash_1.defaultTo)(nodes, []))(accounts);
    }
    reportData() {
        return this.accountsWalker(this.repository.accounts);
    }
}
exports.GeneralLedgerSheet = GeneralLedgerSheet;
//# sourceMappingURL=GeneralLedger.js.map