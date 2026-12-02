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
exports.InventoryAdjustmentsController = void 0;
const swagger_1 = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const InventoryAdjustmentsApplication_service_1 = require("./InventoryAdjustmentsApplication.service");
const CreateQuickInventoryAdjustment_dto_1 = require("./dtos/CreateQuickInventoryAdjustment.dto");
const EditQuickInventoryAdjustment_dto_1 = require("./dtos/EditQuickInventoryAdjustment.dto");
const InventoryAdjustmentsFilter_dto_1 = require("./dtos/InventoryAdjustmentsFilter.dto");
const InventoryAdjustmentsListResponse_dto_1 = require("./dtos/InventoryAdjustmentsListResponse.dto");
const InventoryAdjustmentResponse_dto_1 = require("./dtos/InventoryAdjustmentResponse.dto");
const InventoryAdjustmentEntryResponse_dto_1 = require("./dtos/InventoryAdjustmentEntryResponse.dto");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const RequirePermission_decorator_1 = require("../Roles/RequirePermission.decorator");
const Permission_guard_1 = require("../Roles/Permission.guard");
const Authorization_guard_1 = require("../Roles/Authorization.guard");
const Roles_types_1 = require("../Roles/Roles.types");
const InventoryAdjustments_types_1 = require("./types/InventoryAdjustments.types");
const RequireSubscriptionFeature_decorator_1 = require("../Subscription/decorators/RequireSubscriptionFeature.decorator");
const SubscriptionFeatures_1 = require("../Subscription/SubscriptionFeatures");
let InventoryAdjustmentsController = class InventoryAdjustmentsController {
    constructor(inventoryAdjustmentsApplicationService) {
        this.inventoryAdjustmentsApplicationService = inventoryAdjustmentsApplicationService;
    }
    async createQuickInventoryAdjustment(quickAdjustmentDTO) {
        return this.inventoryAdjustmentsApplicationService.createQuickInventoryAdjustment(quickAdjustmentDTO);
    }
    async deleteInventoryAdjustment(inventoryAdjustmentId) {
        return this.inventoryAdjustmentsApplicationService.deleteInventoryAdjustment(inventoryAdjustmentId);
    }
    async getInventoryAdjustments(filterDTO) {
        return this.inventoryAdjustmentsApplicationService.getInventoryAdjustments(filterDTO);
    }
    async getInventoryAdjustment(inventoryAdjustmentId) {
        return this.inventoryAdjustmentsApplicationService.getInventoryAdjustment(inventoryAdjustmentId);
    }
    async publishInventoryAdjustment(inventoryAdjustmentId) {
        return this.inventoryAdjustmentsApplicationService.publishInventoryAdjustment(inventoryAdjustmentId);
    }
    async editQuickInventoryAdjustment(inventoryAdjustmentId, quickAdjustmentDTO) {
        return this.inventoryAdjustmentsApplicationService.editQuickInventoryAdjustment(inventoryAdjustmentId, quickAdjustmentDTO);
    }
};
exports.InventoryAdjustmentsController = InventoryAdjustmentsController;
__decorate([
    (0, common_1.Post)('quick'),
    (0, RequirePermission_decorator_1.RequirePermission)(InventoryAdjustments_types_1.InventoryAdjustmentAction.CREATE, Roles_types_1.AbilitySubject.InventoryAdjustment),
    (0, swagger_1.ApiOperation)({ summary: 'Create a quick inventory adjustment.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The inventory adjustment has been successfully created.',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateQuickInventoryAdjustment_dto_1.CreateQuickInventoryAdjustmentDto]),
    __metadata("design:returntype", Promise)
], InventoryAdjustmentsController.prototype, "createQuickInventoryAdjustment", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(InventoryAdjustments_types_1.InventoryAdjustmentAction.DELETE, Roles_types_1.AbilitySubject.InventoryAdjustment),
    (0, swagger_1.ApiOperation)({ summary: 'Delete the given inventory adjustment.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The inventory adjustment has been successfully deleted.',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], InventoryAdjustmentsController.prototype, "deleteInventoryAdjustment", null);
__decorate([
    (0, common_1.Get)(),
    (0, RequirePermission_decorator_1.RequirePermission)(InventoryAdjustments_types_1.InventoryAdjustmentAction.VIEW, Roles_types_1.AbilitySubject.InventoryAdjustment),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the inventory adjustments.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The inventory adjustments have been successfully retrieved.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(InventoryAdjustmentsListResponse_dto_1.InventoryAdjustmentsListResponseDto),
        },
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [InventoryAdjustmentsFilter_dto_1.InventoryAdjustmentsFilterDto]),
    __metadata("design:returntype", Promise)
], InventoryAdjustmentsController.prototype, "getInventoryAdjustments", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(InventoryAdjustments_types_1.InventoryAdjustmentAction.VIEW, Roles_types_1.AbilitySubject.InventoryAdjustment),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the inventory adjustment details.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The inventory adjustment details have been successfully retrieved.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(InventoryAdjustmentResponse_dto_1.InventoryAdjustmentResponseDto) },
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], InventoryAdjustmentsController.prototype, "getInventoryAdjustment", null);
__decorate([
    (0, common_1.Put)(':id/publish'),
    (0, RequirePermission_decorator_1.RequirePermission)(InventoryAdjustments_types_1.InventoryAdjustmentAction.EDIT, Roles_types_1.AbilitySubject.InventoryAdjustment),
    (0, swagger_1.ApiOperation)({ summary: 'Publish the given inventory adjustment.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The inventory adjustment has been successfully published.',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], InventoryAdjustmentsController.prototype, "publishInventoryAdjustment", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(InventoryAdjustments_types_1.InventoryAdjustmentAction.EDIT, Roles_types_1.AbilitySubject.InventoryAdjustment),
    (0, swagger_1.ApiOperation)({ summary: 'Edit the given inventory adjustment.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The inventory adjustment has been successfully edited.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(InventoryAdjustmentResponse_dto_1.InventoryAdjustmentResponseDto) },
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, EditQuickInventoryAdjustment_dto_1.EditQuickInventoryAdjustmentDto]),
    __metadata("design:returntype", Promise)
], InventoryAdjustmentsController.prototype, "editQuickInventoryAdjustment", null);
exports.InventoryAdjustmentsController = InventoryAdjustmentsController = __decorate([
    (0, common_1.Controller)('inventory-adjustments'),
    (0, swagger_1.ApiTags)('Inventory Adjustments'),
    (0, RequireSubscriptionFeature_decorator_1.RequireSubscriptionFeature)(SubscriptionFeatures_1.SubscriptionFeature.Inventory),
    (0, swagger_1.ApiExtraModels)(InventoryAdjustmentResponse_dto_1.InventoryAdjustmentResponseDto),
    (0, swagger_1.ApiExtraModels)(InventoryAdjustmentsListResponse_dto_1.InventoryAdjustmentsListResponseDto),
    (0, swagger_1.ApiExtraModels)(InventoryAdjustmentEntryResponse_dto_1.InventoryAdjustmentEntryResponseDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [InventoryAdjustmentsApplication_service_1.InventoryAdjustmentsApplicationService])
], InventoryAdjustmentsController);
//# sourceMappingURL=InventoryAdjustments.controller.js.map