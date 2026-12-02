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
exports.CommandItemCategoryValidatorService = void 0;
const Account_model_1 = require("../../Accounts/models/Account.model");
const ItemCategory_model_1 = require("../models/ItemCategory.model");
const common_1 = require("@nestjs/common");
const ServiceError_1 = require("../../Items/ServiceError");
const constants_1 = require("../constants");
const accounts_1 = require("../../../constants/accounts");
let CommandItemCategoryValidatorService = class CommandItemCategoryValidatorService {
    constructor(itemCategoryModel, accountModel) {
        this.itemCategoryModel = itemCategoryModel;
        this.accountModel = accountModel;
    }
    async validateCategoryNameUniquiness(categoryName, notCategoryId) {
        const foundItemCategory = await this.itemCategoryModel()
            .query()
            .findOne('name', categoryName)
            .onBuild((query) => {
            if (notCategoryId) {
                query.whereNot('id', notCategoryId);
            }
        });
        if (foundItemCategory) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.CATEGORY_NAME_EXISTS, 'The item category name is already exist.');
        }
    }
    async validateSellAccount(sellAccountId) {
        const foundAccount = await this.accountModel()
            .query()
            .findById(sellAccountId);
        if (!foundAccount) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.SELL_ACCOUNT_NOT_FOUND);
        }
        else if (!foundAccount.isRootType(accounts_1.ACCOUNT_ROOT_TYPE.INCOME)) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.SELL_ACCOUNT_NOT_INCOME);
        }
    }
    async validateCostAccount(costAccountId) {
        const foundAccount = await this.accountModel()
            .query()
            .findById(costAccountId);
        if (!foundAccount) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.COST_ACCOUNT_NOT_FOUMD);
        }
        else if (!foundAccount.isRootType(accounts_1.ACCOUNT_ROOT_TYPE.EXPENSE)) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.COST_ACCOUNT_NOT_COGS);
        }
    }
    async validateInventoryAccount(inventoryAccountId) {
        const foundAccount = await this.accountModel()
            .query()
            .findById(inventoryAccountId);
        if (!foundAccount) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.INVENTORY_ACCOUNT_NOT_FOUND);
        }
        else if (!foundAccount.isAccountType(accounts_1.ACCOUNT_TYPE.INVENTORY)) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.INVENTORY_ACCOUNT_NOT_INVENTORY);
        }
    }
};
exports.CommandItemCategoryValidatorService = CommandItemCategoryValidatorService;
exports.CommandItemCategoryValidatorService = CommandItemCategoryValidatorService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(ItemCategory_model_1.ItemCategory.name)),
    __param(1, (0, common_1.Inject)(Account_model_1.Account.name)),
    __metadata("design:paramtypes", [Function, Function])
], CommandItemCategoryValidatorService);
//# sourceMappingURL=CommandItemCategoryValidator.service.js.map