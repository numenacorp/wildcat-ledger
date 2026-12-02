"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TRANSACTIONS_LOCKING_SCHEMA = exports.ERRORS = void 0;
exports.getTransactionsLockingSchemaMeta = getTransactionsLockingSchemaMeta;
exports.ERRORS = {
    TRANSACTIONS_DATE_LOCKED: 'TRANSACTIONS_DATE_LOCKED',
    TRANSACTION_LOCKING_PARTIAL: 'TRANSACTION_LOCKING_PARTIAL',
    TRANSACTION_LOCKING_ALL: 'TRANSACTION_LOCKING_ALL',
    TRANSACTIONS_LOCKING_MODULE_NOT_FOUND: 'TRANSACTIONS_LOCKING_MODULE_NOT_FOUND',
};
exports.TRANSACTIONS_LOCKING_SCHEMA = [
    {
        module: 'sales',
        formattedModule: 'transactions_locking.module.sales.label',
        description: 'transactions_locking.module.sales.desc',
    },
    {
        module: 'purchases',
        formattedModule: 'transactions_locking.module.purchases.label',
        description: 'transactions_locking.module.purchases.desc',
    },
    {
        module: 'financial',
        formattedModule: 'transactions_locking.module.financial.label',
        description: 'transactions_locking.module.financial.desc',
    },
];
function getTransactionsLockingSchemaMeta(module) {
    return exports.TRANSACTIONS_LOCKING_SCHEMA.find((schema) => schema.module === module);
}
//# sourceMappingURL=constants.js.map