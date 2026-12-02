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
exports.ItemCategoryController = void 0;
const common_1 = require("@nestjs/common");
const ItemCategory_application_1 = require("./ItemCategory.application");
const swagger_1 = require("@nestjs/swagger");
const ItemCategory_dto_1 = require("./dtos/ItemCategory.dto");
const GetItemCategoriesQuery_dto_1 = require("./dtos/GetItemCategoriesQuery.dto");
const ItemCategoryResponse_dto_1 = require("./dtos/ItemCategoryResponse.dto");
const BulkDeleteItemCategories_dto_1 = require("./dtos/BulkDeleteItemCategories.dto");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
let ItemCategoryController = class ItemCategoryController {
    constructor(itemCategoryApplication) {
        this.itemCategoryApplication = itemCategoryApplication;
    }
    async createItemCategory(itemCategoryDTO) {
        return this.itemCategoryApplication.createItemCategory(itemCategoryDTO);
    }
    async getItemCategories(filterDTO) {
        return this.itemCategoryApplication.getItemCategories(filterDTO);
    }
    async editItemCategory(id, itemCategoryDTO) {
        return this.itemCategoryApplication.editItemCategory(id, itemCategoryDTO);
    }
    async getItemCategory(id) {
        return this.itemCategoryApplication.getItemCategory(id);
    }
    async validateBulkDeleteItemCategories(bulkDeleteDto) {
        return this.itemCategoryApplication.validateBulkDeleteItemCategories(bulkDeleteDto.ids);
    }
    async bulkDeleteItemCategories(bulkDeleteDto) {
        return this.itemCategoryApplication.bulkDeleteItemCategories(bulkDeleteDto.ids, { skipUndeletable: bulkDeleteDto.skipUndeletable ?? false });
    }
    async deleteItemCategory(id) {
        return this.itemCategoryApplication.deleteItemCategory(id);
    }
};
exports.ItemCategoryController = ItemCategoryController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new item category.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ItemCategory_dto_1.CreateItemCategoryDto]),
    __metadata("design:returntype", Promise)
], ItemCategoryController.prototype, "createItemCategory", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the item categories.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The item categories have been successfully retrieved.',
        schema: {
            type: 'array',
            items: { $ref: (0, swagger_1.getSchemaPath)(ItemCategoryResponse_dto_1.ItemCategoryResponseDto) },
        },
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [GetItemCategoriesQuery_dto_1.GetItemCategoriesQueryDto]),
    __metadata("design:returntype", Promise)
], ItemCategoryController.prototype, "getItemCategories", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Edit the given item category.' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, ItemCategory_dto_1.EditItemCategoryDto]),
    __metadata("design:returntype", Promise)
], ItemCategoryController.prototype, "editItemCategory", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the item category details.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The item category details have been successfully retrieved.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(ItemCategoryResponse_dto_1.ItemCategoryResponseDto) },
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], ItemCategoryController.prototype, "getItemCategory", null);
__decorate([
    (0, common_1.Post)('validate-bulk-delete'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({
        summary: 'Validates which item categories can be deleted and returns counts of deletable and non-deletable item categories.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Validation completed. Returns counts and IDs of deletable and non-deletable item categories.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(BulkDeleteItemCategories_dto_1.ValidateBulkDeleteItemCategoriesResponseDto),
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkDeleteItemCategories_dto_1.BulkDeleteItemCategoriesDto]),
    __metadata("design:returntype", Promise)
], ItemCategoryController.prototype, "validateBulkDeleteItemCategories", null);
__decorate([
    (0, common_1.Post)('bulk-delete'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Deletes multiple item categories in bulk.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The item categories have been successfully deleted.',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkDeleteItemCategories_dto_1.BulkDeleteItemCategoriesDto]),
    __metadata("design:returntype", Promise)
], ItemCategoryController.prototype, "bulkDeleteItemCategories", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete the given item category.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], ItemCategoryController.prototype, "deleteItemCategory", null);
exports.ItemCategoryController = ItemCategoryController = __decorate([
    (0, common_1.Controller)('item-categories'),
    (0, swagger_1.ApiTags)('Item Categories'),
    (0, swagger_1.ApiExtraModels)(ItemCategoryResponse_dto_1.ItemCategoryResponseDto),
    (0, swagger_1.ApiExtraModels)(BulkDeleteItemCategories_dto_1.ValidateBulkDeleteItemCategoriesResponseDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    __metadata("design:paramtypes", [ItemCategory_application_1.ItemCategoryApplication])
], ItemCategoryController);
//# sourceMappingURL=ItemCategory.controller.js.map