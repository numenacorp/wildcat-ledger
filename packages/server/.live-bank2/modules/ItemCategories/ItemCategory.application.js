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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemCategoryApplication = void 0;
const common_1 = require("@nestjs/common");
const CreateItemCategory_service_1 = require("./commands/CreateItemCategory.service");
const DeleteItemCategory_service_1 = require("./commands/DeleteItemCategory.service");
const EditItemCategory_service_1 = require("./commands/EditItemCategory.service");
const GetItemCategory_service_1 = require("./queries/GetItemCategory.service");
const GetItemCategories_service_1 = require("./queries/GetItemCategories.service");
const BulkDeleteItemCategories_service_1 = require("./BulkDeleteItemCategories.service");
const ValidateBulkDeleteItemCategories_service_1 = require("./ValidateBulkDeleteItemCategories.service");
let ItemCategoryApplication = class ItemCategoryApplication {
    constructor(createItemCategoryService, editItemCategoryService, getItemCategoryService, deleteItemCategoryService, getItemCategoriesService, bulkDeleteItemCategoriesService, validateBulkDeleteItemCategoriesService) {
        this.createItemCategoryService = createItemCategoryService;
        this.editItemCategoryService = editItemCategoryService;
        this.getItemCategoryService = getItemCategoryService;
        this.deleteItemCategoryService = deleteItemCategoryService;
        this.getItemCategoriesService = getItemCategoriesService;
        this.bulkDeleteItemCategoriesService = bulkDeleteItemCategoriesService;
        this.validateBulkDeleteItemCategoriesService = validateBulkDeleteItemCategoriesService;
    }
    createItemCategory(itemCategoryDTO, trx) {
        return this.createItemCategoryService.newItemCategory(itemCategoryDTO, trx);
    }
    editItemCategory(itemCategoryId, itemCategoryDTO) {
        return this.editItemCategoryService.editItemCategory(itemCategoryId, itemCategoryDTO);
    }
    getItemCategory(itemCategoryId) {
        return this.getItemCategoryService.getItemCategory(itemCategoryId);
    }
    deleteItemCategory(itemCategoryId) {
        return this.deleteItemCategoryService.deleteItemCategory(itemCategoryId);
    }
    getItemCategories(filterDTO) {
        return this.getItemCategoriesService.getItemCategories(filterDTO);
    }
    bulkDeleteItemCategories(itemCategoryIds, options) {
        return this.bulkDeleteItemCategoriesService.bulkDeleteItemCategories(itemCategoryIds, options);
    }
    validateBulkDeleteItemCategories(itemCategoryIds) {
        return this.validateBulkDeleteItemCategoriesService.validateBulkDeleteItemCategories(itemCategoryIds);
    }
};
exports.ItemCategoryApplication = ItemCategoryApplication;
exports.ItemCategoryApplication = ItemCategoryApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreateItemCategory_service_1.CreateItemCategoryService,
        EditItemCategory_service_1.EditItemCategoryService,
        GetItemCategory_service_1.GetItemCategoryService,
        DeleteItemCategory_service_1.DeleteItemCategoryService,
        GetItemCategories_service_1.GetItemCategoriesService,
        BulkDeleteItemCategories_service_1.BulkDeleteItemCategoriesService,
        ValidateBulkDeleteItemCategories_service_1.ValidateBulkDeleteItemCategoriesService])
], ItemCategoryApplication);
//# sourceMappingURL=ItemCategory.application.js.map