"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rootTypeOf = exports.SINGLE_ACCOUNT_TYPES = exports.CHART_ERRORS = void 0;
exports.findChartProblems = findChartProblems;
exports.validateChart = validateChart;
exports.parentsFirst = parentsFirst;
const markedAccounts_1 = require("./markedAccounts");
const ServiceError_1 = require("../../Items/ServiceError");
const Accounts_constants_1 = require("../../Accounts/Accounts.constants");
const accounts_1 = require("../../../database/tenant/seeds/data/accounts");
exports.CHART_ERRORS = {
    CHART_INVALID: 'CHART_INVALID',
};
exports.SINGLE_ACCOUNT_TYPES = ['accounts-receivable', 'accounts-payable'];
const accountTypeKeys = () => new Set(Accounts_constants_1.ACCOUNT_TYPES.map((type) => type.key));
const rootTypeOf = (accountType) => Accounts_constants_1.ACCOUNT_TYPES.find((type) => type.key === accountType)?.rootType;
exports.rootTypeOf = rootTypeOf;
const predefinedAccounts = () => new Map(accounts_1.AccountsData.map((account) => [account.slug, account.account_type]));
function findChartProblems(accounts) {
    const problems = [];
    const types = accountTypeKeys();
    const predefined = predefinedAccounts();
    const byCode = new Map();
    const seenSlugs = new Set();
    const singles = new Map();
    const rootsSeen = new Set();
    accounts.forEach((account, index) => {
        const report = (problem) => problems.push({ index, code: account.code, problem });
        if (byCode.has(account.code)) {
            report(`The code "${account.code}" is used by more than one account.`);
        }
        else {
            byCode.set(account.code, account);
        }
        if (!types.has(account.accountType)) {
            report(`"${account.accountType}" is not an account type.`);
        }
        if (exports.SINGLE_ACCOUNT_TYPES.includes(account.accountType)) {
            const count = (singles.get(account.accountType) ?? 0) + 1;
            singles.set(account.accountType, count);
            if (count > 1) {
                report(`Only one account of type "${account.accountType}" is allowed.`);
            }
        }
        if (account.typeRoot) {
            const rootType = (0, exports.rootTypeOf)(account.accountType);
            if (account.parentCode) {
                report('A type root has no parent.');
            }
            if (rootType && rootsSeen.has(rootType)) {
                report(`The chart marks more than one type root for ${rootType}.`);
            }
            if (rootType)
                rootsSeen.add(rootType);
            if (account.slug || exports.SINGLE_ACCOUNT_TYPES.includes(account.accountType)) {
                report('A type root is not an account documents post to.');
            }
        }
        if (account.slug && (0, markedAccounts_1.isMarkedAccountSlug)(account.slug)) {
            const wanted = markedAccounts_1.MARKED_ACCOUNTS[account.slug];
            if ((0, exports.rootTypeOf)(account.accountType) !== wanted) {
                report(`The account marked "${account.slug}" must be of root type ${wanted}.`);
            }
            if (seenSlugs.has(account.slug)) {
                report(`"${account.slug}" is marked on more than one account.`);
            }
            seenSlugs.add(account.slug);
        }
        else if (account.slug) {
            const predefinedType = predefined.get(account.slug);
            if (!predefinedType) {
                report(`"${account.slug}" is not a predefined account.`);
            }
            else if (predefinedType !== account.accountType) {
                report(`The predefined account "${account.slug}" is of type "${predefinedType}", not "${account.accountType}".`);
            }
            if (seenSlugs.has(account.slug)) {
                report(`The predefined account "${account.slug}" is named more than once.`);
            }
            seenSlugs.add(account.slug);
        }
    });
    accounts.forEach((account, index) => {
        if (!account.parentCode)
            return;
        const report = (problem) => problems.push({ index, code: account.code, problem });
        const parent = byCode.get(account.parentCode);
        if (!parent) {
            report(`The parent "${account.parentCode}" is not in the chart.`);
            return;
        }
        const rootType = (0, exports.rootTypeOf)(account.accountType);
        const parentRootType = (0, exports.rootTypeOf)(parent.accountType);
        if (rootType && parentRootType && rootType !== parentRootType) {
            report(`The parent "${account.parentCode}" is ${parentRootType}, and the account is ${rootType}.`);
        }
        let parentCode = account.parentCode;
        let steps = 0;
        while (parentCode && steps <= accounts.length) {
            if (parentCode === account.code) {
                report('The account is its own ancestor.');
                return;
            }
            parentCode = byCode.get(parentCode)?.parentCode;
            steps += 1;
        }
    });
    return problems;
}
function validateChart(accounts) {
    const problems = findChartProblems(accounts);
    if (problems.length > 0) {
        throw new ServiceError_1.ServiceError(exports.CHART_ERRORS.CHART_INVALID, `The chart of accounts is not valid: ${problems[0].problem}`, { problems });
    }
}
function parentsFirst(accounts) {
    const byCode = new Map(accounts.map((account) => [account.code, account]));
    const depth = (account) => {
        let level = 0;
        let parentCode = account.parentCode;
        while (parentCode && level <= accounts.length) {
            level += 1;
            parentCode = byCode.get(parentCode)?.parentCode;
        }
        return level;
    };
    return accounts
        .map((account, index) => ({ account, index, level: depth(account) }))
        .sort((a, b) => a.level - b.level || a.index - b.index)
        .map(({ account }) => account);
}
//# sourceMappingURL=chart.js.map