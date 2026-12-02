"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ERRORS = exports.VendorDefaultViews = exports.DEFAULT_VIEW_COLUMNS = void 0;
exports.DEFAULT_VIEW_COLUMNS = [];
exports.VendorDefaultViews = [
    {
        name: 'Overdue',
        slug: 'overdue',
        rolesLogicExpression: '1',
        roles: [
            { index: 1, fieldKey: 'status', comparator: 'equals', value: 'overdue' },
        ],
        columns: exports.DEFAULT_VIEW_COLUMNS,
    },
    {
        name: 'Unpaid',
        slug: 'unpaid',
        rolesLogicExpression: '1',
        roles: [
            { index: 1, fieldKey: 'status', comparator: 'equals', value: 'unpaid' },
        ],
        columns: exports.DEFAULT_VIEW_COLUMNS,
    },
];
exports.ERRORS = {
    VENDOR_HAS_TRANSACTIONS: 'VENDOR_HAS_TRANSACTIONS',
    VENDOR_ALREADY_ACTIVE: 'VENDOR_ALREADY_ACTIVE',
};
//# sourceMappingURL=constants.js.map