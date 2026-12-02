"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrialBalanceSheet = void 0;
const lodash_1 = require("lodash");
const function_1 = require("fp-ts/function");
const FinancialSheet_1 = require("../../common/FinancialSheet");
const all_conditions_passed_1 = require("../../../../utils/all-conditions-passed");
const flat_to_nested_array_1 = require("../../../../utils/flat-to-nested-array");
const Report_types_1 = require("../../types/Report.types");
const _utils_1 = require("./_utils");
class TrialBalanceSheet extends FinancialSheet_1.FinancialSheet {
    constructor(query, repository, meta) {
        super();
        this.accountTransformer = (account) => {
            const debit = this.getClosingAccountDebit(account.id);
            const credit = this.getClosingAccountCredit(account.id);
            const balance = this.getClosingAccountTotal(account.id);
            return {
                id: account.id,
                parentAccountId: account.parentAccountId,
                name: account.name,
                formattedName: account.code
                    ? `${account.name} - ${account.code}`
                    : `${account.name}`,
                code: account.code,
                accountNormal: account.accountNormal,
                credit,
                debit,
                balance,
                currencyCode: this.baseCurrency,
                formattedCredit: this.formatNumber(credit),
                formattedDebit: this.formatNumber(debit),
                formattedBalance: this.formatNumber(balance),
            };
        };
        this.accountFilter = (accountNode) => {
            const { noneTransactions, noneZero, onlyActive } = this.query;
            const condsPairFilters = [
                [noneTransactions, this.filterNoneTransactions],
                [noneZero, this.filterNoneZero],
                [onlyActive, this.filterActiveOnly],
            ];
            return (0, all_conditions_passed_1.allPassedConditionsPass)(condsPairFilters)(accountNode);
        };
        this.accountsFilter = (accountsNodes) => {
            return accountsNodes.filter(this.accountFilter);
        };
        this.accountsMapper = (accountsNodes) => {
            return accountsNodes.map(this.accountTransformer);
        };
        this.filterNoneTransactions = (accountNode) => {
            const depsAccountsIds = this.repository.accountsDepGraph.dependenciesOf(accountNode.id);
            const accountLedger = this.repository.totalAccountsLedger.whereAccountsIds([
                accountNode.id,
                ...depsAccountsIds,
            ]);
            return !accountLedger.isEmpty();
        };
        this.filterNoneZero = (accountNode) => {
            return accountNode.balance !== 0;
        };
        this.filterActiveOnly = (accountNode) => {
            return accountNode.credit !== 0 || accountNode.debit !== 0;
        };
        this.nestedAccountsNode = (flattenAccounts) => {
            return (0, flat_to_nested_array_1.flatToNestedArray)(flattenAccounts, {
                id: 'id',
                parentId: 'parentAccountId',
            });
        };
        this.sortAccounts = (accountsNodes) => {
            return (0, _utils_1.sortTrialBalanceAccounts)(accountsNodes, this.query.columnSortBy, this.query.sortOrder);
        };
        this.query = query;
        this.repository = repository;
        this.numberFormat = this.query.numberFormat;
        this.baseCurrency = meta.baseCurrency;
        this.dateFormat = meta.dateFormat || Report_types_1.DEFAULT_REPORT_META.dateFormat;
    }
    getClosingAccountCredit(accountId) {
        const depsAccountsIds = this.repository.accountsDepGraph.dependenciesOf(accountId);
        return this.repository.totalAccountsLedger
            .whereAccountsIds([accountId, ...depsAccountsIds])
            .getClosingCredit();
    }
    getClosingAccountDebit(accountId) {
        const depsAccountsIds = this.repository.accountsDepGraph.dependenciesOf(accountId);
        return this.repository.totalAccountsLedger
            .whereAccountsIds([accountId, ...depsAccountsIds])
            .getClosingDebit();
    }
    getClosingAccountTotal(accountId) {
        const credit = this.getClosingAccountCredit(accountId);
        const debit = this.getClosingAccountDebit(accountId);
        return debit - credit;
    }
    tatalSection(accountsBalances) {
        const credit = (0, lodash_1.sumBy)(accountsBalances, 'credit');
        const debit = (0, lodash_1.sumBy)(accountsBalances, 'debit');
        const balance = (0, lodash_1.sumBy)(accountsBalances, 'balance');
        const currencyCode = this.baseCurrency;
        return {
            credit,
            debit,
            balance,
            currencyCode,
            formattedCredit: this.formatTotalNumber(credit),
            formattedDebit: this.formatTotalNumber(debit),
            formattedBalance: this.formatTotalNumber(balance),
        };
    }
    accountsSection(accounts) {
        return (0, function_1.flow)(this.accountsMapper, this.sortAccounts, this.nestedAccountsNode, this.accountsFilter)(accounts);
    }
    reportData() {
        const accounts = this.accountsSection(this.repository.accounts);
        const total = this.tatalSection(accounts);
        return { accounts, total };
    }
}
exports.TrialBalanceSheet = TrialBalanceSheet;
//# sourceMappingURL=TrialBalanceSheet.js.map