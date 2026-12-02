"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bankPaging = exports.BANK_LINE_STATUSES = exports.BANK_ACCOUNT_TYPES = exports.BANK_FIRST_SYNC_WAIT_MS = exports.BANK_FIRST_SYNC_TRIES = exports.BANK_SYNC_STALE_MS = exports.BANK_SPLIT_MAX_PARTS = exports.BANK_BULK_MAX = exports.BANK_LINES_MAX_PAGE_SIZE = exports.BANK_LINE_REFERENCE = exports.BANK_ERRORS = void 0;
exports.BANK_ERRORS = {
    BANK_ACCOUNT_NOT_FOUND: 'bank_account_not_found',
    BANK_LINE_NOT_FOUND: 'bank_line_not_found',
    BANK_CONNECTION_NOT_FOUND: 'bank_connection_not_found',
    BANK_PARTS_NOT_BALANCED: 'BANK_PARTS_NOT_BALANCED',
    BANK_PART_ACCOUNT_NAMED_ONCE: 'BANK_PART_ACCOUNT_NAMED_ONCE',
    BANK_CATEGORIZATION_ONE_KIND: 'BANK_CATEGORIZATION_ONE_KIND',
    BANK_PART_OWN_ACCOUNT: 'BANK_PART_OWN_ACCOUNT',
    BANK_ACCOUNT_NOT_ACTIVE: 'BANK_ACCOUNT_NOT_ACTIVE',
    PLAID_NOT_CONFIGURED: 'PLAID_NOT_CONFIGURED',
    PLAID_REFUSED: 'PLAID_REFUSED',
};
exports.BANK_LINE_REFERENCE = 'BankLine';
exports.BANK_LINES_MAX_PAGE_SIZE = 500;
exports.BANK_BULK_MAX = 200;
exports.BANK_SPLIT_MAX_PARTS = 20;
exports.BANK_SYNC_STALE_MS = 10 * 60 * 1000;
exports.BANK_FIRST_SYNC_TRIES = 4;
exports.BANK_FIRST_SYNC_WAIT_MS = 2000;
exports.BANK_ACCOUNT_TYPES = ['bank', 'card'];
exports.BANK_LINE_STATUSES = [
    'uncategorized',
    'categorized',
    'split',
    'excluded',
];
const bankPaging = (query) => ({
    page: Math.max(1, Number(query.page) || 1),
    pageSize: Math.min(Math.max(1, Number(query.pageSize) || 50), exports.BANK_LINES_MAX_PAGE_SIZE),
});
exports.bankPaging = bankPaging;
//# sourceMappingURL=bank.constants.js.map