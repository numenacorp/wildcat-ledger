"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ERRORS = exports.CustomerDefaultViews = exports.DEFAULT_VIEW_COLUMNS = void 0;
exports.DEFAULT_VIEW_COLUMNS = [];
exports.CustomerDefaultViews = [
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
    CUSTOMER_HAS_TRANSACTIONS: 'CUSTOMER_HAS_TRANSACTIONS',
    CUSTOMER_ALREADY_ACTIVE: 'CUSTOMER_ALREADY_ACTIVE',
};
//# sourceMappingURL=constants.js.map