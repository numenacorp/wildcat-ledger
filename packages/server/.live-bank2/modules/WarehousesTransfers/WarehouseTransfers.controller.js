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
exports.WarehouseTransfersController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const WarehouseTransferApplication_1 = require("./WarehouseTransferApplication");
const WarehouseTransfer_dto_1 = require("./dtos/WarehouseTransfer.dto");
const GetWarehouseTransfersQuery_dto_1 = require("../Warehouses/dtos/GetWarehouseTransfersQuery.dto");
const WarehouseTransferResponse_dto_1 = require("./dtos/WarehouseTransferResponse.dto");
const PaginatedResults_dto_1 = require("../../common/dtos/PaginatedResults.dto");
const BulkDelete_dto_1 = require("../../common/dtos/BulkDelete.dto");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const RequirePermission_decorator_1 = require("../Roles/RequirePermission.decorator");
const Permission_guard_1 = require("../Roles/Permission.guard");
const Authorization_guard_1 = require("../Roles/Authorization.guard");
const Roles_types_1 = require("../Roles/Roles.types");
const Warehouse_types_1 = require("../Warehouses/Warehouse.types");
const RequireSubscriptionFeature_decorator_1 = require("../Subscription/decorators/RequireSubscriptionFeature.decorator");
const SubscriptionFeatures_1 = require("../Subscription/SubscriptionFeatures");
let WarehouseTransfersController = class WarehouseTransfersController {
    constructor(warehouseTransferApplication) {
        this.warehouseTransferApplication = warehouseTransferApplication;
    }
    async validateBulkDeleteWarehouseTransfers(bulkDeleteDto) {
        return this.warehouseTransferApplication.validateBulkDeleteWarehouseTransfers(bulkDeleteDto.ids);
    }
    async bulkDeleteWarehouseTransfers(bulkDeleteDto) {
        return this.warehouseTransferApplication.bulkDeleteWarehouseTransfers(bulkDeleteDto.ids, { skipUndeletable: bulkDeleteDto.skipUndeletable ?? false });
    }
    async createWarehouseTransfer(createWarehouseTransferDTO) {
        const warehouse = await this.warehouseTransferApplication.createWarehouseTransfer(createWarehouseTransferDTO);
        return {
            id: warehouse.id,
            message: 'The warehouse transfer transaction has been created successfully.',
        };
    }
    async editWarehouseTransfer(id, editWarehouseTransferDTO) {
        const warehouseTransfer = await this.warehouseTransferApplication.editWarehouseTransfer(id, editWarehouseTransferDTO);
        return {
            id: warehouseTransfer.id,
            message: 'The warehouse transfer transaction has been edited successfully.',
        };
    }
    async initiateTransfer(id) {
        await this.warehouseTransferApplication.initiateWarehouseTransfer(id);
        return {
            id,
            message: 'The given warehouse transfer has been initialized.',
        };
    }
    async deliverTransfer(id) {
        await this.warehouseTransferApplication.transferredWarehouseTransfer(id);
        return {
            id,
            message: 'The given warehouse transfer has been delivered.',
        };
    }
    async getWarehousesTransfers(query) {
        const { data, pagination, filter } = await this.warehouseTransferApplication.getWarehousesTransfers(query);
        return {
            data,
            pagination,
            filter,
        };
    }
    async getWarehouseTransfer(id) {
        const warehouseTransfer = await this.warehouseTransferApplication.getWarehouseTransfer(id);
        return warehouseTransfer;
    }
    async deleteWarehouseTransfer(id) {
        await this.warehouseTransferApplication.deleteWarehouseTransfer(id);
        return {
            message: 'The warehouse transfer transaction has been deleted successfully.',
        };
    }
};
exports.WarehouseTransfersController = WarehouseTransfersController;
__decorate([
    (0, common_1.Post)('validate-bulk-delete'),
    (0, RequirePermission_decorator_1.RequirePermission)(Warehouse_types_1.WarehouseTransferAction.DELETE, Roles_types_1.AbilitySubject.Warehouse),
    (0, swagger_1.ApiOperation)({
        summary: 'Validates which warehouse transfers can be deleted and returns the results.',
    }),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Validation completed with counts and IDs of deletable and non-deletable warehouse transfers.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(BulkDelete_dto_1.ValidateBulkDeleteResponseDto),
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkDelete_dto_1.BulkDeleteDto]),
    __metadata("design:returntype", Promise)
], WarehouseTransfersController.prototype, "validateBulkDeleteWarehouseTransfers", null);
__decorate([
    (0, common_1.Post)('bulk-delete'),
    (0, RequirePermission_decorator_1.RequirePermission)(Warehouse_types_1.WarehouseTransferAction.DELETE, Roles_types_1.AbilitySubject.Warehouse),
    (0, swagger_1.ApiOperation)({ summary: 'Deletes multiple warehouse transfers.' }),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Warehouse transfers deleted successfully.',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkDelete_dto_1.BulkDeleteDto]),
    __metadata("design:returntype", Promise)
], WarehouseTransfersController.prototype, "bulkDeleteWarehouseTransfers", null);
__decorate([
    (0, common_1.Post)(),
    (0, RequirePermission_decorator_1.RequirePermission)(Warehouse_types_1.WarehouseTransferAction.CREATE, Roles_types_1.AbilitySubject.Warehouse),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new warehouse transfer transaction.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The warehouse transfer transaction has been created successfully.',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [WarehouseTransfer_dto_1.CreateWarehouseTransferDto]),
    __metadata("design:returntype", Promise)
], WarehouseTransfersController.prototype, "createWarehouseTransfer", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(Warehouse_types_1.WarehouseTransferAction.EDIT, Roles_types_1.AbilitySubject.Warehouse),
    (0, swagger_1.ApiOperation)({ summary: 'Edit the given warehouse transfer transaction.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The warehouse transfer transaction has been edited successfully.',
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, WarehouseTransfer_dto_1.EditWarehouseTransferDto]),
    __metadata("design:returntype", Promise)
], WarehouseTransfersController.prototype, "editWarehouseTransfer", null);
__decorate([
    (0, common_1.Put)(':id/initiate'),
    (0, RequirePermission_decorator_1.RequirePermission)(Warehouse_types_1.WarehouseTransferAction.EDIT, Roles_types_1.AbilitySubject.Warehouse),
    (0, swagger_1.ApiOperation)({ summary: 'Initiate the given warehouse transfer.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The warehouse transfer has been initiated successfully.',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], WarehouseTransfersController.prototype, "initiateTransfer", null);
__decorate([
    (0, common_1.Put)(':id/transferred'),
    (0, RequirePermission_decorator_1.RequirePermission)(Warehouse_types_1.WarehouseTransferAction.EDIT, Roles_types_1.AbilitySubject.Warehouse),
    (0, swagger_1.ApiOperation)({
        summary: 'Mark the given warehouse transfer as transferred.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The warehouse transfer has been marked as transferred successfully.',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], WarehouseTransfersController.prototype, "deliverTransfer", null);
__decorate([
    (0, common_1.Get)(),
    (0, RequirePermission_decorator_1.RequirePermission)(Warehouse_types_1.WarehouseTransferAction.VIEW, Roles_types_1.AbilitySubject.Warehouse),
    (0, swagger_1.ApiOperation)({
        summary: 'Retrieve warehouse transfer transactions with pagination.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The warehouse transfer transactions have been retrieved successfully.',
        schema: {
            allOf: [
                { $ref: (0, swagger_1.getSchemaPath)(PaginatedResults_dto_1.PaginatedResponseDto) },
                {
                    properties: {
                        data: {
                            type: 'array',
                            items: { $ref: (0, swagger_1.getSchemaPath)(WarehouseTransferResponse_dto_1.WarehouseTransferResponseDto) },
                        },
                    },
                },
            ],
        },
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [GetWarehouseTransfersQuery_dto_1.GetWarehouseTransfersQueryDto]),
    __metadata("design:returntype", Promise)
], WarehouseTransfersController.prototype, "getWarehousesTransfers", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(Warehouse_types_1.WarehouseTransferAction.VIEW, Roles_types_1.AbilitySubject.Warehouse),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieve warehouse transfer transaction details.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The warehouse transfer transaction details have been retrieved successfully.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(WarehouseTransferResponse_dto_1.WarehouseTransferResponseDto),
        },
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], WarehouseTransfersController.prototype, "getWarehouseTransfer", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(Warehouse_types_1.WarehouseTransferAction.DELETE, Roles_types_1.AbilitySubject.Warehouse),
    (0, swagger_1.ApiOperation)({ summary: 'Delete the given warehouse transfer transaction.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The warehouse transfer transaction has been deleted successfully.',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], WarehouseTransfersController.prototype, "deleteWarehouseTransfer", null);
exports.WarehouseTransfersController = WarehouseTransfersController = __decorate([
    (0, common_1.Controller)('warehouse-transfers'),
    (0, swagger_1.ApiTags)('Warehouse Transfers'),
    (0, RequireSubscriptionFeature_decorator_1.RequireSubscriptionFeature)(SubscriptionFeatures_1.SubscriptionFeature.Warehouses),
    (0, swagger_1.ApiExtraModels)(WarehouseTransferResponse_dto_1.WarehouseTransferResponseDto, PaginatedResults_dto_1.PaginatedResponseDto),
    (0, swagger_1.ApiExtraModels)(BulkDelete_dto_1.ValidateBulkDeleteResponseDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard),
    __param(0, (0, common_1.Inject)(WarehouseTransferApplication_1.WarehouseTransferApplication)),
    __metadata("design:paramtypes", [WarehouseTransferApplication_1.WarehouseTransferApplication])
], WarehouseTransfersController);
//# sourceMappingURL=WarehouseTransfers.controller.js.map