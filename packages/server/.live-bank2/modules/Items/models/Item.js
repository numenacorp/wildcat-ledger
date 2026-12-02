"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Item = void 0;
const TenantBaseModel_1 = require("../../System/models/TenantBaseModel");
const objection_1 = require("objection");
const ExportableModel_decorator_1 = require("../../Export/decorators/ExportableModel.decorator");
const InjectModelMeta_decorator_1 = require("../../Tenancy/TenancyModels/decorators/InjectModelMeta.decorator");
const Item_meta_1 = require("./Item.meta");
const Import_decorator_1 = require("../../Import/decorators/Import.decorator");
const LockMutateBaseCurrency_decorator_1 = require("../../../common/decorators/LockMutateBaseCurrency.decorator");
const InjectModelDefaultViews_decorator_1 = require("../../Views/decorators/InjectModelDefaultViews.decorator");
const Items_constants_1 = require("../Items.constants");
let Item = class Item extends TenantBaseModel_1.TenantBaseModel {
    static get tableName() {
        return 'items';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get modifiers() {
        return {
            updateQuantityOnHand(query, value) {
                const q = query.where('type', 'inventory');
                if (value > 0) {
                    q.increment('quantityOnHand', value);
                }
                if (value < 0) {
                    q.decrement('quantityOnHand', Math.abs(value));
                }
                return q;
            },
            inactiveMode(query, active = false) {
                query.where('items.active', !active);
            },
        };
    }
    static get searchRoles() {
        return [
            { condition: 'or', fieldKey: 'name', comparator: 'contains' },
            { condition: 'or', fieldKey: 'code', comparator: 'like' },
        ];
    }
    static get relationMappings() {
        const { Account } = require('../../Accounts/models/Account.model');
        const { ItemCategory, } = require('../../ItemCategories/models/ItemCategory.model');
        const { ItemWarehouseQuantity, } = require('../../Warehouses/models/ItemWarehouseQuantity');
        const { ItemEntry, } = require('../../TransactionItemEntry/models/ItemEntry');
        const { InventoryAdjustmentEntry, } = require('../../InventoryAdjutments/models/InventoryAdjustmentEntry');
        const { TaxRateModel } = require('../../TaxRates/models/TaxRate.model');
        return {
            category: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: ItemCategory,
                join: {
                    from: 'items.categoryId',
                    to: 'items_categories.id',
                },
            },
            costAccount: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Account,
                join: {
                    from: 'items.costAccountId',
                    to: 'accounts.id',
                },
            },
            sellAccount: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Account,
                join: {
                    from: 'items.sellAccountId',
                    to: 'accounts.id',
                },
            },
            inventoryAccount: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Account,
                join: {
                    from: 'items.inventoryAccountId',
                    to: 'accounts.id',
                },
            },
            itemWarehouses: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: ItemWarehouseQuantity,
                join: {
                    from: 'items.id',
                    to: 'items_warehouses_quantity.itemId',
                },
            },
            itemEntries: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: ItemEntry,
                join: {
                    from: 'items.id',
                    to: 'items_entries.itemId',
                },
            },
            inventoryAdjustmentsEntries: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: InventoryAdjustmentEntry,
                join: {
                    from: 'items.id',
                    to: 'inventory_adjustments_entries.itemId',
                },
            },
            sellTaxRate: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: TaxRateModel,
                join: {
                    from: 'items.sellTaxRateId',
                    to: 'tax_rates.id',
                },
            },
            purchaseTaxRate: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: TaxRateModel,
                join: {
                    from: 'items.purchaseTaxRateId',
                    to: 'tax_rates.id',
                },
            },
        };
    }
};
exports.Item = Item;
exports.Item = Item = __decorate([
    (0, ExportableModel_decorator_1.ExportableModel)(),
    (0, Import_decorator_1.ImportableModel)(),
    (0, LockMutateBaseCurrency_decorator_1.PreventMutateBaseCurrency)(),
    (0, InjectModelMeta_decorator_1.InjectModelMeta)(Item_meta_1.ItemMeta),
    (0, InjectModelDefaultViews_decorator_1.InjectModelDefaultViews)(Items_constants_1.ItemDefaultViews)
], Item);
//# sourceMappingURL=Item.js.map