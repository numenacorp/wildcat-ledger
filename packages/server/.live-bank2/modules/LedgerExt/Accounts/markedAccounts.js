"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MARKED_ACCOUNT_ERRORS = exports.markedAccountSetting = exports.isMarkedAccountSlug = exports.MARKED_ACCOUNTS = void 0;
exports.MARKED_ACCOUNTS = {
    'payments-out-clearing': 'liability',
    'payments-in-clearing': 'asset',
    'unapplied-cash-expense': 'expense',
    'unapplied-cash-income': 'income',
    'uncategorized-expense': 'expense',
    'uncategorized-income': 'income',
    'unearned-revenue': 'liability',
    sales: 'income',
    'fixed-assets': 'asset',
    'accumulated-depreciation': 'asset',
    depreciation: 'expense',
};
const isMarkedAccountSlug = (slug) => typeof slug === 'string' &&
    Object.prototype.hasOwnProperty.call(exports.MARKED_ACCOUNTS, slug);
exports.isMarkedAccountSlug = isMarkedAccountSlug;
const markedAccountSetting = (slug) => `marked_account:${slug}`;
exports.markedAccountSetting = markedAccountSetting;
exports.MARKED_ACCOUNT_ERRORS = {
    ACCOUNT_NOT_MARKED: 'LEDGER_ACCOUNT_NOT_MARKED',
};
//# sourceMappingURL=markedAccounts.js.map