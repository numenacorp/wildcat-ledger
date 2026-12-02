"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var Account_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.Account = void 0;
const lodash_1 = require("lodash");
const objection_1 = require("objection");
const dependency_graph_1 = require("../../../libs/dependency-graph");
const accounts_1 = require("../../../constants/accounts");
const AccountTypesUtils_1 = require("../../../libs/accounts-utils/AccountTypesUtils");
const TenantBaseModel_1 = require("../../System/models/TenantBaseModel");
const flat_to_nested_array_1 = require("../../../utils/flat-to-nested-array");
const ExportableModel_decorator_1 = require("../../Export/decorators/ExportableModel.decorator");
const Account_meta_1 = require("./Account.meta");
const InjectModelMeta_decorator_1 = require("../../Tenancy/TenancyModels/decorators/InjectModelMeta.decorator");
const Import_decorator_1 = require("../../Import/decorators/Import.decorator");
const InjectModelDefaultViews_decorator_1 = require("../../Views/decorators/InjectModelDefaultViews.decorator");
const constants_1 = require("../constants");
let Account = Account_1 = class Account extends TenantBaseModel_1.TenantBaseModel {
    static get tableName() {
        return 'accounts';
    }
    static get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get virtualAttributes() {
        return [
            'accountTypeLabel',
            'accountParentType',
            'accountRootType',
            'accountNormal',
            'accountNormalFormatted',
            'isBalanceSheetAccount',
            'isPLSheet',
        ];
    }
    get accountNormal() {
        return AccountTypesUtils_1.AccountTypesUtils.getType(this.accountType, 'normal');
    }
    get accountNormalFormatted() {
        const paris = {
            credit: 'Credit',
            debit: 'Debit',
        };
        return paris[this.accountNormal] || '';
    }
    get accountTypeLabel() {
        return AccountTypesUtils_1.AccountTypesUtils.getType(this.accountType, 'label');
    }
    get accountParentType() {
        return AccountTypesUtils_1.AccountTypesUtils.getType(this.accountType, 'parentType');
    }
    get accountRootType() {
        return AccountTypesUtils_1.AccountTypesUtils.getType(this.accountType, 'rootType');
    }
    get isBalanceSheetAccount() {
        return this.isBalanceSheet();
    }
    get isPLSheet() {
        return this.isProfitLossSheet();
    }
    static get resourceable() {
        return true;
    }
    static get modifiers() {
        const TABLE_NAME = Account_1.tableName;
        return {
            inactiveMode(query, active = false) {
                query.where('accounts.active', !active);
            },
            filterAccounts(query, accountIds) {
                if (accountIds.length > 0) {
                    query.whereIn(`${TABLE_NAME}.id`, accountIds);
                }
            },
            filterAccountTypes(query, typesIds) {
                if (typesIds.length > 0) {
                    query.whereIn('account_types.account_type_id', typesIds);
                }
            },
            viewRolesBuilder(_query, _conditionals, _expression) {
            },
            sortColumnBuilder(_query, _columnKey, _direction) {
            },
            filterByRootType(query, rootType) {
                const filterTypes = accounts_1.ACCOUNT_TYPES.filter((accountType) => accountType.rootType === rootType).map((accountType) => accountType.key);
                query.whereIn('account_type', filterTypes);
            },
            filterByAccountNormal(query, accountNormal) {
                const filterTypes = accounts_1.ACCOUNT_TYPES.filter((accountType) => accountType.normal === accountNormal).map((accountType) => accountType.key);
                query.whereIn('account_type', filterTypes);
            },
            findBySlug(query, slug) {
                query.where('slug', slug).first();
            },
            preventMutateBaseCurrency(query) {
                const accountsTypes = (0, accounts_1.getAccountsSupportsMultiCurrency)();
                const accountsTypesKeys = accountsTypes.map((type) => type.key);
                query
                    .whereIn('accountType', accountsTypesKeys)
                    .where('seededAt', null)
                    .first();
            },
        };
    }
    static get relationMappings() {
        const { AccountTransaction } = require('./AccountTransaction.model');
        const { Item } = require('../../Items/models/Item');
        const { PlaidItem } = require('../../BankingPlaid/models/PlaidItem');
        return {
            transactions: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: AccountTransaction,
                join: {
                    from: 'accounts.id',
                    to: 'accounts_transactions.accountId',
                },
            },
            itemsCostAccount: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: Item,
                join: {
                    from: 'accounts.id',
                    to: 'items.costAccountId',
                },
            },
            itemsSellAccount: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: Item,
                join: {
                    from: 'accounts.id',
                    to: 'items.sellAccountId',
                },
            },
            plaidItem: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: PlaidItem,
                join: {
                    from: 'accounts.plaidItemId',
                    to: 'plaid_items.plaidItemId',
                },
            },
        };
    }
    isAccountType(accountType) {
        const types = (0, lodash_1.castArray)(accountType);
        return types.indexOf(this.accountType) !== -1;
    }
    isRootType(rootType) {
        return AccountTypesUtils_1.AccountTypesUtils.isRootTypeEqualsKey(this.accountType, rootType);
    }
    isParentType(parentType) {
        return AccountTypesUtils_1.AccountTypesUtils.isParentTypeEqualsKey(this.accountType, parentType);
    }
    isBalanceSheet() {
        return AccountTypesUtils_1.AccountTypesUtils.isTypeBalanceSheet(this.accountType);
    }
    isProfitLossSheet() {
        return AccountTypesUtils_1.AccountTypesUtils.isTypePLSheet(this.accountType);
    }
    isIncomeSheet() {
        return this.isProfitLossSheet();
    }
    static toNestedArray(accounts, _options = { children: 'children' }) {
        return (0, flat_to_nested_array_1.flatToNestedArray)(accounts, {
            id: 'id',
            parentId: 'parentAccountId',
        });
    }
    static toDependencyGraph(accounts) {
        return dependency_graph_1.default.fromArray(accounts, {
            itemId: 'id',
            parentItemId: 'parentAccountId',
        });
    }
    static get searchRoles() {
        return [
            { condition: 'or', fieldKey: 'name', comparator: 'contains' },
            { condition: 'or', fieldKey: 'code', comparator: 'like' },
        ];
    }
    static get preventMutateBaseCurrency() {
        return true;
    }
};
exports.Account = Account;
exports.Account = Account = Account_1 = __decorate([
    (0, ExportableModel_decorator_1.ExportableModel)(),
    (0, Import_decorator_1.ImportableModel)(),
    (0, InjectModelMeta_decorator_1.InjectModelMeta)(Account_meta_1.AccountMeta),
    (0, InjectModelDefaultViews_decorator_1.InjectModelDefaultViews)(constants_1.AccountDefaultViews)
], Account);
//# sourceMappingURL=Account.model.js.map