"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionsLockingMetaTransformer = void 0;
const lodash_1 = require("lodash");
const constants_1 = require("../constants");
const Transformer_1 = require("../../Transformer/Transformer");
const TransactionsLocking_types_1 = require("../types/TransactionsLocking.types");
class TransactionsLockingMetaTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'module',
                'formattedModule',
                'description',
                'formattedLockToDate',
                'formattedUnlockFromDate',
                'formattedUnlockToDate',
            ];
        };
        this.module = () => {
            return this.options.module;
        };
        this.formattedModule = () => {
            return this.options.module === TransactionsLocking_types_1.TransactionsLockingGroup.All
                ? this.context.i18n.t('transactions_locking.module.all_transactions')
                : this.context.i18n.t((0, lodash_1.get)((0, constants_1.getTransactionsLockingSchemaMeta)(this.options.module), 'formattedModule'));
        };
        this.description = () => {
            return this.options.module === TransactionsLocking_types_1.TransactionsLockingGroup.All
                ? ''
                : this.context.i18n.t((0, lodash_1.get)((0, constants_1.getTransactionsLockingSchemaMeta)(this.options.module), 'description'));
        };
        this.formattedUnlockToDate = (item) => {
            return item.unlockToDate ? this.formatDate(item.unlockToDate) : '';
        };
        this.formattedUnlockFromDate = (item) => {
            return item.unlockFromDate ? this.formatDate(item.unlockFromDate) : '';
        };
        this.formattedLockToDate = (item) => {
            return item.lockToDate ? this.formatDate(item.lockToDate) : '';
        };
    }
}
exports.TransactionsLockingMetaTransformer = TransactionsLockingMetaTransformer;
//# sourceMappingURL=TransactionsLockingMetaTransformer.js.map