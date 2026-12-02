"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecurringJournalDefaultViews = exports.RECURRING_JOURNAL_DEFAULT_VIEW_COLUMNS = void 0;
exports.RECURRING_JOURNAL_DEFAULT_VIEW_COLUMNS = [];
exports.RecurringJournalDefaultViews = [
    {
        name: 'Active',
        slug: 'active',
        rolesLogicExpression: '1',
        roles: [
            {
                index: 1,
                fieldKey: 'status',
                comparator: 'equals',
                value: 'active',
            },
        ],
        columns: exports.RECURRING_JOURNAL_DEFAULT_VIEW_COLUMNS,
    },
    {
        name: 'Paused',
        slug: 'paused',
        rolesLogicExpression: '1',
        roles: [
            {
                index: 1,
                fieldKey: 'status',
                comparator: 'equals',
                value: 'paused',
            },
        ],
        columns: exports.RECURRING_JOURNAL_DEFAULT_VIEW_COLUMNS,
    },
    {
        name: 'Completed',
        slug: 'completed',
        rolesLogicExpression: '1',
        roles: [
            {
                index: 1,
                fieldKey: 'status',
                comparator: 'equals',
                value: 'completed',
            },
        ],
        columns: exports.RECURRING_JOURNAL_DEFAULT_VIEW_COLUMNS,
    },
];
//# sourceMappingURL=constants.js.map