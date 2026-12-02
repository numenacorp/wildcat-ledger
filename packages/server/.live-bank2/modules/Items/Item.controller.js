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
exports.ItemsController = void 0;
const common_1 = require("@nestjs/common");
const Tenant_controller_1 = require("../Tenancy/Tenant.controller");
const ItemsApplication_service_1 = require("./ItemsApplication.service");
const swagger_1 = require("@nestjs/swagger");
const Item_dto_1 = require("./dtos/Item.dto");
const GetItemsQuery_dto_1 = require("./dtos/GetItemsQuery.dto");
const itemResponse_dto_1 = require("./dtos/itemResponse.dto");
const PaginatedResults_dto_1 = require("../../common/dtos/PaginatedResults.dto");
const ItemInvoiceResponse_dto_1 = require("./dtos/ItemInvoiceResponse.dto");
const ItemEstimatesResponse_dto_1 = require("./dtos/ItemEstimatesResponse.dto");
const ItemBillsResponse_dto_1 = require("./dtos/ItemBillsResponse.dto");
const ItemReceiptsResponse_dto_1 = require("./dtos/ItemReceiptsResponse.dto");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const BulkDeleteItems_dto_1 = require("./dtos/BulkDeleteItems.dto");
const ItemErrorResponse_dto_1 = require("./dtos/ItemErrorResponse.dto");
const RequirePermission_decorator_1 = require("../Roles/RequirePermission.decorator");
const Permission_guard_1 = require("../Roles/Permission.guard");
const Authorization_guard_1 = require("../Roles/Authorization.guard");
const Roles_types_1 = require("../Roles/Roles.types");
const Item_1 = require("../../interfaces/Item");
let ItemsController = class ItemsController extends Tenant_controller_1.TenantController {
    constructor(itemsApplication) {
        super();
        this.itemsApplication = itemsApplication;
    }
    async getItems(filterDTO) {
        return this.itemsApplication.getItems(filterDTO);
    }
    async editItem(id, editItemDto) {
        const itemId = parseInt(id, 10);
        await this.itemsApplication.editItem(itemId, editItemDto);
        return { id: itemId, message: 'The item has been successfully updated.' };
    }
    async validateBulkDeleteItems(bulkDeleteDto) {
        return this.itemsApplication.validateBulkDeleteItems(bulkDeleteDto.ids);
    }
    async bulkDeleteItems(bulkDeleteDto) {
        return this.itemsApplication.bulkDeleteItems(bulkDeleteDto.ids, {
            skipUndeletable: bulkDeleteDto.skipUndeletable ?? false,
        });
    }
    async createItem(createItemDto) {
        const itemId = await this.itemsApplication.createItem(createItemDto);
        return { id: itemId, message: 'The item has been successfully created.' };
    }
    async deleteItem(id) {
        const itemId = parseInt(id, 10);
        return this.itemsApplication.deleteItem(itemId);
    }
    async inactivateItem(id) {
        const itemId = parseInt(id, 10);
        return this.itemsApplication.inactivateItem(itemId);
    }
    async activateItem(id) {
        const itemId = parseInt(id, 10);
        return this.itemsApplication.activateItem(itemId);
    }
    async getItem(id) {
        const itemId = parseInt(id, 10);
        return this.itemsApplication.getItem(itemId);
    }
    async getItemInvoicesTransactions(id) {
        const itemId = parseInt(id, 10);
        return this.itemsApplication.getItemInvoicesTransactions(itemId);
    }
    async getItemBillTransactions(id) {
        const itemId = parseInt(id, 10);
        return this.itemsApplication.getItemBillTransactions(itemId);
    }
    async getItemEstimatesTransactions(id) {
        const itemId = parseInt(id, 10);
        return this.itemsApplication.getItemEstimatesTransactions(itemId);
    }
    async getItemReceiptTransactions(id) {
        const itemId = parseInt(id, 10);
        return this.itemsApplication.getItemReceiptsTransactions(itemId);
    }
};
exports.ItemsController = ItemsController;
__decorate([
    (0, common_1.Get)(),
    (0, RequirePermission_decorator_1.RequirePermission)(Item_1.ItemAction.VIEW, Roles_types_1.AbilitySubject.Item),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the item list.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The item list has been successfully retrieved.',
        schema: {
            allOf: [
                { $ref: (0, swagger_1.getSchemaPath)(PaginatedResults_dto_1.PaginatedResponseDto) },
                {
                    properties: {
                        data: {
                            type: 'array',
                            items: { $ref: (0, swagger_1.getSchemaPath)(itemResponse_dto_1.ItemResponseDto) },
                        },
                    },
                },
            ],
        },
    }),
    (0, swagger_1.ApiQuery)({
        name: 'customViewId',
        required: false,
        type: Number,
        description: 'Custom view ID for filtering',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'filterRoles',
        required: false,
        type: Array,
        description: 'Array of filter roles',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'columnSortBy',
        required: false,
        type: String,
        description: 'Column sort direction',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'sortOrder',
        required: false,
        type: String,
        enum: ['DESC', 'ASC'],
        description: 'Sort order direction',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'stringifiedFilterRoles',
        required: false,
        type: String,
        description: 'Stringified filter roles',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'searchKeyword',
        required: false,
        type: String,
        description: 'Search keyword',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'viewSlug',
        required: false,
        type: String,
        description: 'View slug for filtering',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'page',
        required: false,
        type: Number,
        description: 'Page number for pagination',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'pageSize',
        required: false,
        type: Number,
        description: 'Number of items per page',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'inactiveMode',
        required: false,
        type: Boolean,
        description: 'Filter for inactive items',
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [GetItemsQuery_dto_1.GetItemsQueryDto]),
    __metadata("design:returntype", Promise)
], ItemsController.prototype, "getItems", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(Item_1.ItemAction.EDIT, Roles_types_1.AbilitySubject.Item),
    (0, swagger_1.ApiOperation)({ summary: 'Edit the given item (product or service).' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The item has been successfully updated.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Validation error. Possible error types: ITEM_NAME_EXISTS, INVENTORY_ACCOUNT_CANNOT_MODIFIED, TYPE_CANNOT_CHANGE_WITH_ITEM_HAS_TRANSACTIONS, etc.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(ItemErrorResponse_dto_1.ItemApiErrorResponseDto),
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The item not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The item id',
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Item_dto_1.EditItemDto]),
    __metadata("design:returntype", Promise)
], ItemsController.prototype, "editItem", null);
__decorate([
    (0, common_1.Post)('validate-bulk-delete'),
    (0, common_1.HttpCode)(200),
    (0, RequirePermission_decorator_1.RequirePermission)(Item_1.ItemAction.DELETE, Roles_types_1.AbilitySubject.Item),
    (0, swagger_1.ApiOperation)({
        summary: 'Validates which items can be deleted and returns counts of deletable and non-deletable items.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Validation completed. Returns counts and IDs of deletable and non-deletable items.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(BulkDeleteItems_dto_1.ValidateBulkDeleteItemsResponseDto),
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkDeleteItems_dto_1.BulkDeleteItemsDto]),
    __metadata("design:returntype", Promise)
], ItemsController.prototype, "validateBulkDeleteItems", null);
__decorate([
    (0, common_1.Post)('bulk-delete'),
    (0, common_1.HttpCode)(200),
    (0, RequirePermission_decorator_1.RequirePermission)(Item_1.ItemAction.DELETE, Roles_types_1.AbilitySubject.Item),
    (0, swagger_1.ApiOperation)({ summary: 'Deletes multiple items in bulk.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The items have been successfully deleted.',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkDeleteItems_dto_1.BulkDeleteItemsDto]),
    __metadata("design:returntype", Promise)
], ItemsController.prototype, "bulkDeleteItems", null);
__decorate([
    (0, common_1.Post)(),
    (0, RequirePermission_decorator_1.RequirePermission)(Item_1.ItemAction.CREATE, Roles_types_1.AbilitySubject.Item),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new item (product or service).' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The item has been successfully created.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Validation error. Possible error types: ITEM_NAME_EXISTS, ITEM_CATEOGRY_NOT_FOUND, COST_ACCOUNT_NOT_COGS, SELL_ACCOUNT_NOT_INCOME, INVENTORY_ACCOUNT_NOT_INVENTORY, INCOME_ACCOUNT_REQUIRED_WITH_SELLABLE_ITEM, COST_ACCOUNT_REQUIRED_WITH_PURCHASABLE_ITEM, etc.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(ItemErrorResponse_dto_1.ItemApiErrorResponseDto),
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Item_dto_1.CreateItemDto]),
    __metadata("design:returntype", Promise)
], ItemsController.prototype, "createItem", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(Item_1.ItemAction.DELETE, Roles_types_1.AbilitySubject.Item),
    (0, swagger_1.ApiOperation)({ summary: 'Delete the given item (product or service).' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The item has been successfully deleted.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Cannot delete item. Possible error types: ITEM_HAS_ASSOCIATED_TRANSACTINS, ITEM_HAS_ASSOCIATED_INVENTORY_ADJUSTMENT, etc.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(ItemErrorResponse_dto_1.ItemApiErrorResponseDto),
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The item not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The item id',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ItemsController.prototype, "deleteItem", null);
__decorate([
    (0, common_1.Patch)(':id/inactivate'),
    (0, RequirePermission_decorator_1.RequirePermission)(Item_1.ItemAction.EDIT, Roles_types_1.AbilitySubject.Item),
    (0, swagger_1.ApiOperation)({ summary: 'Inactivate the given item (product or service).' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The item has been successfully inactivated.',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The item not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The item id',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ItemsController.prototype, "inactivateItem", null);
__decorate([
    (0, common_1.Patch)(':id/activate'),
    (0, RequirePermission_decorator_1.RequirePermission)(Item_1.ItemAction.EDIT, Roles_types_1.AbilitySubject.Item),
    (0, swagger_1.ApiOperation)({ summary: 'Activate the given item (product or service).' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The item has been successfully activated.',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The item not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The item id',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ItemsController.prototype, "activateItem", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(Item_1.ItemAction.VIEW, Roles_types_1.AbilitySubject.Item),
    (0, swagger_1.ApiOperation)({ summary: 'Get the given item (product or service).' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The item details have been successfully retrieved.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(itemResponse_dto_1.ItemResponseDto),
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The item not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The item id',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ItemsController.prototype, "getItem", null);
__decorate([
    (0, common_1.Get)(':id/invoices'),
    (0, RequirePermission_decorator_1.RequirePermission)(Item_1.ItemAction.VIEW, Roles_types_1.AbilitySubject.Item),
    (0, swagger_1.ApiOperation)({
        summary: 'Retrieves the item associated invoices transactions.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The item associated invoices transactions have been successfully retrieved.',
        schema: {
            type: 'array',
            items: { $ref: (0, swagger_1.getSchemaPath)(ItemInvoiceResponse_dto_1.ItemInvoiceResponseDto) },
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The item not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The item id',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ItemsController.prototype, "getItemInvoicesTransactions", null);
__decorate([
    (0, common_1.Get)(':id/bills'),
    (0, RequirePermission_decorator_1.RequirePermission)(Item_1.ItemAction.VIEW, Roles_types_1.AbilitySubject.Item),
    (0, swagger_1.ApiOperation)({
        summary: 'Retrieves the item associated bills transactions.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The item associated bills transactions have been successfully retrieved.',
        schema: {
            type: 'array',
            items: { $ref: (0, swagger_1.getSchemaPath)(ItemBillsResponse_dto_1.ItemBillsResponseDto) },
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The item not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The item id',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ItemsController.prototype, "getItemBillTransactions", null);
__decorate([
    (0, common_1.Get)(':id/estimates'),
    (0, RequirePermission_decorator_1.RequirePermission)(Item_1.ItemAction.VIEW, Roles_types_1.AbilitySubject.Item),
    (0, swagger_1.ApiOperation)({
        summary: 'Retrieves the item associated estimates transactions.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The item associated estimate transactions have been successfully retrieved.',
        schema: {
            type: 'array',
            items: { $ref: (0, swagger_1.getSchemaPath)(ItemEstimatesResponse_dto_1.ItemEstimatesResponseDto) },
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The item not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The item id',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ItemsController.prototype, "getItemEstimatesTransactions", null);
__decorate([
    (0, common_1.Get)(':id/receipts'),
    (0, RequirePermission_decorator_1.RequirePermission)(Item_1.ItemAction.VIEW, Roles_types_1.AbilitySubject.Item),
    (0, swagger_1.ApiOperation)({
        summary: 'Retrieves the item associated receipts transactions.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The item associated receipts transactions have been successfully retrieved.',
        schema: {
            type: 'array',
            items: { $ref: (0, swagger_1.getSchemaPath)(ItemReceiptsResponse_dto_1.ItemReceiptsResponseDto) },
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The item not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The item id',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ItemsController.prototype, "getItemReceiptTransactions", null);
exports.ItemsController = ItemsController = __decorate([
    (0, common_1.Controller)('/items'),
    (0, swagger_1.ApiTags)('Items'),
    (0, swagger_1.ApiExtraModels)(itemResponse_dto_1.ItemResponseDto),
    (0, swagger_1.ApiExtraModels)(PaginatedResults_dto_1.PaginatedResponseDto),
    (0, swagger_1.ApiExtraModels)(ItemInvoiceResponse_dto_1.ItemInvoiceResponseDto),
    (0, swagger_1.ApiExtraModels)(ItemEstimatesResponse_dto_1.ItemEstimatesResponseDto),
    (0, swagger_1.ApiExtraModels)(ItemBillsResponse_dto_1.ItemBillsResponseDto),
    (0, swagger_1.ApiExtraModels)(ItemEstimatesResponse_dto_1.ItemEstimatesResponseDto),
    (0, swagger_1.ApiExtraModels)(ItemReceiptsResponse_dto_1.ItemReceiptsResponseDto),
    (0, swagger_1.ApiExtraModels)(BulkDeleteItems_dto_1.ValidateBulkDeleteItemsResponseDto),
    (0, swagger_1.ApiExtraModels)(ItemErrorResponse_dto_1.ItemApiErrorResponseDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [ItemsApplication_service_1.ItemsApplicationService])
], ItemsController);
//# sourceMappingURL=Item.controller.js.map