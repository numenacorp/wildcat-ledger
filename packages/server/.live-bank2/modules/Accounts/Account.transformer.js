"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AccountTransformer = void 0;
const Transformer_1 = require("../Transformer/Transformer");
const flat_to_nested_array_1 = require("../../utils/flat-to-nested-array");
const assoc_depth_level_to_object_tree_1 = require("../../utils/assoc-depth-level-to-object-tree");
const nested_array_to_flatten_1 = require("../../utils/nested-array-to-flatten");
const Accounts_types_1 = require("./Accounts.types");
class AccountTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'accountTypeLabel',
                'accountNormalFormatted',
                'formattedAmount',
                'flattenName',
                'bankBalanceFormatted',
                'lastFeedsUpdatedAtFormatted',
                'isFeedsPaused',
            ];
        };
        this.excludeAttributes = () => {
            return ['plaidItem'];
        };
        this.flattenName = (account) => {
            const parentDependantsIds = this.options.accountsGraph.dependantsOf(account.id);
            const prefixAccounts = parentDependantsIds.map((dependId) => {
                const node = this.options.accountsGraph.getNodeData(dependId);
                return `${node.name}: `;
            });
            return `${prefixAccounts}${account.name}`;
        };
        this.formattedAmount = (account) => {
            return this.formatNumber(account.amount, {
                currencyCode: account.currencyCode,
            });
        };
        this.bankBalanceFormatted = (account) => {
            return this.formatNumber(account.bankBalance, {
                currencyCode: account.currencyCode,
            });
        };
        this.lastFeedsUpdatedAtFormatted = (account) => {
            return account.lastFeedsUpdatedAt
                ? this.formatDate(account.lastFeedsUpdatedAt)
                : '';
        };
        this.isFeedsPaused = (account) => {
            return account.plaidItem?.isPaused || false;
        };
        this.accountTypeLabel = (account) => {
            return this.context.i18n.t(account.accountTypeLabel);
        };
        this.accountNormalFormatted = (account) => {
            return this.context.i18n.t(account.accountNormalFormatted);
        };
        this.postCollectionTransform = (accounts) => {
            const transformed = (0, flat_to_nested_array_1.flatToNestedArray)(accounts, {
                id: 'id',
                parentId: 'parentAccountId',
            });
            const transformed2 = (0, assoc_depth_level_to_object_tree_1.assocDepthLevelToObjectTree)(transformed, 1, 'accountLevel');
            return this.options.structure === Accounts_types_1.IAccountsStructureType.Flat
                ? (0, nested_array_to_flatten_1.nestedArrayToFlatten)(transformed2)
                : transformed2;
        };
    }
}
exports.AccountTransformer = AccountTransformer;
//# sourceMappingURL=Account.transformer.js.map