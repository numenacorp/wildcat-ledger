"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.paging = exports.OPENING_EQUITY_SLUG = exports.FUNDING_REFERENCE = exports.VALUE_UPDATE_REFERENCE = exports.OPENING_REFERENCE = exports.OPENING_MAX_BALANCES = exports.BOOKS_LIST_MAX_PAGE_SIZE = exports.BOOKS_ERRORS = void 0;
exports.BOOKS_ERRORS = {
    FIXED_ASSET_NOT_FOUND: 'fixed_asset_not_found',
    LOAN_NOT_FOUND: 'loan_not_found',
    ACCUMULATED_ACCOUNT_NOT_SET: 'ACCUMULATED_ACCOUNT_NOT_SET',
    ACCOUNT_NAMED_ONCE: 'ACCOUNT_NAMED_ONCE',
    OPENING_BALANCES_ALREADY_IMPORTED: 'OPENING_BALANCES_ALREADY_IMPORTED',
    OPENING_ACCOUNT_NOT_FOUND: 'OPENING_ACCOUNT_NOT_FOUND',
    OPENING_ACCOUNT_NAMED_TWICE: 'OPENING_ACCOUNT_NAMED_TWICE',
    OPENING_AFTER_BOOKS_START: 'OPENING_AFTER_BOOKS_START',
    OPENING_CONTROL_ACCOUNT_ROW: 'OPENING_CONTROL_ACCOUNT_ROW',
    FUNDING_ACCOUNT_REQUIRED: 'FUNDING_ACCOUNT_REQUIRED',
    FUNDING_ACCOUNT_NOT_ALLOWED: 'FUNDING_ACCOUNT_NOT_ALLOWED',
};
exports.BOOKS_LIST_MAX_PAGE_SIZE = 50000;
exports.OPENING_MAX_BALANCES = 5000;
exports.OPENING_REFERENCE = 'OpeningBalance';
exports.VALUE_UPDATE_REFERENCE = 'FixedAssetValueUpdate';
exports.FUNDING_REFERENCE = 'RecordFunding';
exports.OPENING_EQUITY_SLUG = 'opening-balance-equity';
const paging = (query) => ({
    page: Math.max(1, Number(query.page) || 1),
    pageSize: Math.min(Math.max(1, Number(query.pageSize) || 50), exports.BOOKS_LIST_MAX_PAGE_SIZE),
});
exports.paging = paging;
//# sourceMappingURL=books.constants.js.map