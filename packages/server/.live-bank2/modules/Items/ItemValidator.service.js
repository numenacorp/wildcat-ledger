"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemsValidators = void 0;
const common_1 = require("@nestjs/common");
const accounts_1 = require("../../constants/accounts");
const ServiceError_1 = require("./ServiceError");
const Items_constants_1 = require("./Items.constants");
const Item_1 = require("./models/Item");
const Account_model_1 = require("../Accounts/models/Account.model");
const TaxRate_model_1 = require("../TaxRates/models/TaxRate.model");
const ItemEntry_1 = require("../TransactionItemEntry/models/ItemEntry");
const ItemCategory_model_1 = require("../ItemCategories/models/ItemCategory.model");
const AccountTransaction_model_1 = require("../Accounts/models/AccountTransaction.model");
const InventoryAdjustment_1 = require("../InventoryAdjutments/models/InventoryAdjustment");
let ItemsValidators = class ItemsValidators {
    constructor(itemModel, accountModel, taxRateModel, itemEntryModel, itemCategoryModel, accountTransactionModel, inventoryAdjustmentEntryModel) {
        this.itemModel = itemModel;
        this.accountModel = accountModel;
        this.taxRateModel = taxRateModel;
        this.itemEntryModel = itemEntryModel;
        this.itemCategoryModel = itemCategoryModel;
        this.accountTransactionModel = accountTransactionModel;
        this.inventoryAdjustmentEntryModel = inventoryAdjustmentEntryModel;
    }
    async validateItemNameUniquiness(itemName, notItemId) {
        const foundItems = await this.itemModel()
            .query()
            .onBuild((builder) => {
            builder.where('name', itemName);
            if (notItemId) {
                builder.whereNot('id', notItemId);
            }
        });
        if (foundItems.length > 0) {
            throw new ServiceError_1.ServiceError(Items_constants_1.ERRORS.ITEM_NAME_EXISTS, 'The item name is already exist.');
        }
    }
    async validateItemCostAccountExistance(costAccountId) {
        const foundAccount = await this.accountModel()
            .query()
            .findById(costAccountId);
        if (!foundAccount) {
            throw new ServiceError_1.ServiceError(Items_constants_1.ERRORS.COST_ACCOUNT_NOT_FOUMD);
        }
        else if (!foundAccount.isParentType(accounts_1.ACCOUNT_PARENT_TYPE.EXPENSE)) {
            throw new ServiceError_1.ServiceError(Items_constants_1.ERRORS.COST_ACCOUNT_NOT_COGS);
        }
    }
    async validateItemSellAccountExistance(sellAccountId) {
        const foundAccount = await this.accountModel()
            .query()
            .findById(sellAccountId);
        if (!foundAccount) {
            throw new ServiceError_1.ServiceError(Items_constants_1.ERRORS.SELL_ACCOUNT_NOT_FOUND);
        }
        else if (!foundAccount.isParentType(accounts_1.ACCOUNT_ROOT_TYPE.INCOME)) {
            throw new ServiceError_1.ServiceError(Items_constants_1.ERRORS.SELL_ACCOUNT_NOT_INCOME);
        }
    }
    validateIncomeAccountExistance(sellable, incomeAccountId) {
        if (sellable && !incomeAccountId) {
            throw new ServiceError_1.ServiceError(Items_constants_1.ERRORS.INCOME_ACCOUNT_REQUIRED_WITH_SELLABLE_ITEM, 'Income account is require with sellable item.');
        }
    }
    validateCostAccountExistance(purchasable, costAccountId) {
        if (purchasable && !costAccountId) {
            throw new ServiceError_1.ServiceError(Items_constants_1.ERRORS.COST_ACCOUNT_REQUIRED_WITH_PURCHASABLE_ITEM, 'The cost account is required with purchasable item.');
        }
    }
    async validateItemInventoryAccountExistance(inventoryAccountId) {
        const foundAccount = await this.accountModel()
            .query()
            .findById(inventoryAccountId);
        if (!foundAccount) {
            throw new ServiceError_1.ServiceError(Items_constants_1.ERRORS.INVENTORY_ACCOUNT_NOT_FOUND);
        }
        else if (!foundAccount.isAccountType(accounts_1.ACCOUNT_TYPE.INVENTORY)) {
            throw new ServiceError_1.ServiceError(Items_constants_1.ERRORS.INVENTORY_ACCOUNT_NOT_INVENTORY);
        }
    }
    async validateItemCategoryExistance(itemCategoryId) {
        const foundCategory = await this.itemCategoryModel()
            .query()
            .findById(itemCategoryId);
        if (!foundCategory) {
            throw new ServiceError_1.ServiceError(Items_constants_1.ERRORS.ITEM_CATEOGRY_NOT_FOUND);
        }
    }
    async validateHasNoInvoicesOrBills(itemId) {
        const ids = Array.isArray(itemId) ? itemId : [itemId];
        const foundItemEntries = await this.itemEntryModel()
            .query()
            .whereIn('item_id', ids);
        if (foundItemEntries.length > 0) {
            throw new ServiceError_1.ServiceError(ids.length > 1
                ? Items_constants_1.ERRORS.ITEMS_HAVE_ASSOCIATED_TRANSACTIONS
                : Items_constants_1.ERRORS.ITEM_HAS_ASSOCIATED_TRANSACTINS);
        }
    }
    async validateHasNoInventoryAdjustments(itemId) {
        const itemsIds = Array.isArray(itemId) ? itemId : [itemId];
        const inventoryAdjEntries = await this.inventoryAdjustmentEntryModel()
            .query()
            .whereIn('item_id', itemsIds);
        if (inventoryAdjEntries.length > 0) {
            throw new ServiceError_1.ServiceError(Items_constants_1.ERRORS.ITEM_HAS_ASSOCIATED_INVENTORY_ADJUSTMENT);
        }
    }
    async validateEditItemTypeToInventory(oldItem, newItemDTO) {
        if (newItemDTO.type === oldItem.type || oldItem.type === 'inventory') {
            return;
        }
        const itemTransactionsCount = await this.accountTransactionModel()
            .query()
            .where('item_id', oldItem.id)
            .count('item_id', { as: 'transactions' })
            .first();
        if (itemTransactionsCount.transactions > 0) {
            throw new ServiceError_1.ServiceError(Items_constants_1.ERRORS.TYPE_CANNOT_CHANGE_WITH_ITEM_HAS_TRANSACTIONS);
        }
    }
    async validateItemInvnetoryAccountModified(oldItem, newItemDTO) {
        if (newItemDTO.type !== 'inventory' ||
            oldItem.inventoryAccountId === newItemDTO.inventoryAccountId) {
            return;
        }
        const transactions = await this.accountTransactionModel().query().where({
            itemId: oldItem.id,
        });
        if (transactions.length > 0) {
            throw new ServiceError_1.ServiceError(Items_constants_1.ERRORS.INVENTORY_ACCOUNT_CANNOT_MODIFIED);
        }
    }
    validateEditItemFromInventory(itemDTO, oldItem) {
        if (itemDTO.type &&
            oldItem.type === 'inventory' &&
            itemDTO.type !== oldItem.type) {
            throw new ServiceError_1.ServiceError(Items_constants_1.ERRORS.ITEM_CANNOT_CHANGE_INVENTORY_TYPE);
        }
    }
    async validatePurchaseTaxRateExistance(taxRateId) {
        const foundTaxRate = await this.taxRateModel().query().findById(taxRateId);
        if (!foundTaxRate) {
            throw new ServiceError_1.ServiceError(Items_constants_1.ERRORS.PURCHASE_TAX_RATE_NOT_FOUND);
        }
    }
    async validateSellTaxRateExistance(taxRateId) {
        const foundTaxRate = await this.taxRateModel().query().findById(taxRateId);
        if (!foundTaxRate) {
            throw new ServiceError_1.ServiceError(Items_constants_1.ERRORS.SELL_TAX_RATE_NOT_FOUND);
        }
    }
};
exports.ItemsValidators = ItemsValidators;
exports.ItemsValidators = ItemsValidators = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Item_1.Item.name)),
    __param(1, (0, common_1.Inject)(Account_model_1.Account.name)),
    __param(2, (0, common_1.Inject)(TaxRate_model_1.TaxRateModel.name)),
    __param(3, (0, common_1.Inject)(ItemEntry_1.ItemEntry.name)),
    __param(4, (0, common_1.Inject)(ItemCategory_model_1.ItemCategory.name)),
    __param(5, (0, common_1.Inject)(AccountTransaction_model_1.AccountTransaction.name)),
    __param(6, (0, common_1.Inject)(InventoryAdjustment_1.InventoryAdjustment.name)),
    __metadata("design:paramtypes", [Function, Function, Function, Function, Function, Function, Function])
], ItemsValidators);
//# sourceMappingURL=ItemValidator.service.js.map