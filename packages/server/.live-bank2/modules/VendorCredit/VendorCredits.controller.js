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
exports.VendorCreditsController = void 0;
const common_1 = require("@nestjs/common");
const VendorCreditsApplication_service_1 = require("./VendorCreditsApplication.service");
const GetVendorCreditsQuery_dto_1 = require("./dtos/GetVendorCreditsQuery.dto");
const swagger_1 = require("@nestjs/swagger");
const VendorCredit_dto_1 = require("./dtos/VendorCredit.dto");
const VendorCreditResponse_dto_1 = require("./dtos/VendorCreditResponse.dto");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const BulkDelete_dto_1 = require("../../common/dtos/BulkDelete.dto");
const RequirePermission_decorator_1 = require("../Roles/RequirePermission.decorator");
const Permission_guard_1 = require("../Roles/Permission.guard");
const Authorization_guard_1 = require("../Roles/Authorization.guard");
const Roles_types_1 = require("../Roles/Roles.types");
const VendorCredit_types_1 = require("./types/VendorCredit.types");
const RequireSubscriptionFeature_decorator_1 = require("../Subscription/decorators/RequireSubscriptionFeature.decorator");
const SubscriptionFeatures_1 = require("../Subscription/SubscriptionFeatures");
let VendorCreditsController = class VendorCreditsController {
    constructor(vendorCreditsApplication) {
        this.vendorCreditsApplication = vendorCreditsApplication;
    }
    async validateBulkDeleteVendorCredits(bulkDeleteDto) {
        return this.vendorCreditsApplication.validateBulkDeleteVendorCredits(bulkDeleteDto.ids);
    }
    async bulkDeleteVendorCredits(bulkDeleteDto) {
        return this.vendorCreditsApplication.bulkDeleteVendorCredits(bulkDeleteDto.ids, { skipUndeletable: bulkDeleteDto.skipUndeletable ?? false });
    }
    async createVendorCredit(dto) {
        return this.vendorCreditsApplication.createVendorCredit(dto);
    }
    async openVendorCredit(vendorCreditId) {
        return this.vendorCreditsApplication.openVendorCredit(vendorCreditId);
    }
    async getVendorCredits(filterDTO) {
        return this.vendorCreditsApplication.getVendorCredits(filterDTO);
    }
    async editVendorCredit(vendorCreditId, dto) {
        return this.vendorCreditsApplication.editVendorCredit(vendorCreditId, dto);
    }
    async deleteVendorCredit(vendorCreditId) {
        return this.vendorCreditsApplication.deleteVendorCredit(vendorCreditId);
    }
    async getVendorCredit(vendorCreditId) {
        return this.vendorCreditsApplication.getVendorCredit(vendorCreditId);
    }
};
exports.VendorCreditsController = VendorCreditsController;
__decorate([
    (0, common_1.Post)('validate-bulk-delete'),
    (0, RequirePermission_decorator_1.RequirePermission)(VendorCredit_types_1.VendorCreditAction.Delete, Roles_types_1.AbilitySubject.VendorCredit),
    (0, swagger_1.ApiOperation)({
        summary: 'Validates which vendor credits can be deleted and returns the results.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Validation completed with counts and IDs of deletable and non-deletable vendor credits.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(BulkDelete_dto_1.ValidateBulkDeleteResponseDto),
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkDelete_dto_1.BulkDeleteDto]),
    __metadata("design:returntype", Promise)
], VendorCreditsController.prototype, "validateBulkDeleteVendorCredits", null);
__decorate([
    (0, common_1.Post)('bulk-delete'),
    (0, RequirePermission_decorator_1.RequirePermission)(VendorCredit_types_1.VendorCreditAction.Delete, Roles_types_1.AbilitySubject.VendorCredit),
    (0, swagger_1.ApiOperation)({ summary: 'Deletes multiple vendor credits.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Vendor credits deleted successfully',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkDelete_dto_1.BulkDeleteDto]),
    __metadata("design:returntype", Promise)
], VendorCreditsController.prototype, "bulkDeleteVendorCredits", null);
__decorate([
    (0, common_1.Post)(),
    (0, RequirePermission_decorator_1.RequirePermission)(VendorCredit_types_1.VendorCreditAction.Create, Roles_types_1.AbilitySubject.VendorCredit),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new vendor credit.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [VendorCredit_dto_1.CreateVendorCreditDto]),
    __metadata("design:returntype", Promise)
], VendorCreditsController.prototype, "createVendorCredit", null);
__decorate([
    (0, common_1.Put)(':id/open'),
    (0, RequirePermission_decorator_1.RequirePermission)(VendorCredit_types_1.VendorCreditAction.Edit, Roles_types_1.AbilitySubject.VendorCredit),
    (0, swagger_1.ApiOperation)({ summary: 'Open the given vendor credit.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], VendorCreditsController.prototype, "openVendorCredit", null);
__decorate([
    (0, common_1.Get)(),
    (0, RequirePermission_decorator_1.RequirePermission)(VendorCredit_types_1.VendorCreditAction.View, Roles_types_1.AbilitySubject.VendorCredit),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the vendor credits.' }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [GetVendorCreditsQuery_dto_1.GetVendorCreditsQueryDto]),
    __metadata("design:returntype", Promise)
], VendorCreditsController.prototype, "getVendorCredits", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(VendorCredit_types_1.VendorCreditAction.Edit, Roles_types_1.AbilitySubject.VendorCredit),
    (0, swagger_1.ApiOperation)({ summary: 'Edit the given vendor credit.' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, VendorCredit_dto_1.EditVendorCreditDto]),
    __metadata("design:returntype", Promise)
], VendorCreditsController.prototype, "editVendorCredit", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(VendorCredit_types_1.VendorCreditAction.Delete, Roles_types_1.AbilitySubject.VendorCredit),
    (0, swagger_1.ApiOperation)({ summary: 'Delete the given vendor credit.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], VendorCreditsController.prototype, "deleteVendorCredit", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(VendorCredit_types_1.VendorCreditAction.View, Roles_types_1.AbilitySubject.VendorCredit),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the vendor credit details.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The vendor credit details have been successfully retrieved.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(VendorCreditResponse_dto_1.VendorCreditResponseDto) },
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], VendorCreditsController.prototype, "getVendorCredit", null);
exports.VendorCreditsController = VendorCreditsController = __decorate([
    (0, common_1.Controller)('vendor-credits'),
    (0, swagger_1.ApiTags)('Vendor Credits'),
    (0, RequireSubscriptionFeature_decorator_1.RequireSubscriptionFeature)(SubscriptionFeatures_1.SubscriptionFeature.VendorCredits),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, swagger_1.ApiExtraModels)(BulkDelete_dto_1.ValidateBulkDeleteResponseDto, VendorCreditResponse_dto_1.VendorCreditResponseDto),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [VendorCreditsApplication_service_1.VendorCreditsApplicationService])
], VendorCreditsController);
//# sourceMappingURL=VendorCredits.controller.js.map