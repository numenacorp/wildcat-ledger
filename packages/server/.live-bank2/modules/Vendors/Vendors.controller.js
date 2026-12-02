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
exports.VendorsController = void 0;
const common_1 = require("@nestjs/common");
const VendorsApplication_service_1 = require("./VendorsApplication.service");
const VendorOpeningBalanceEdit_dto_1 = require("./dtos/VendorOpeningBalanceEdit.dto");
const swagger_1 = require("@nestjs/swagger");
const CreateVendor_dto_1 = require("./dtos/CreateVendor.dto");
const EditVendor_dto_1 = require("./dtos/EditVendor.dto");
const GetVendorsQuery_dto_1 = require("./dtos/GetVendorsQuery.dto");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const BulkDeleteVendors_dto_1 = require("./dtos/BulkDeleteVendors.dto");
const VendorResponse_dto_1 = require("./dtos/VendorResponse.dto");
const VendorsListResponse_dto_1 = require("./dtos/VendorsListResponse.dto");
const RequirePermission_decorator_1 = require("../Roles/RequirePermission.decorator");
const Permission_guard_1 = require("../Roles/Permission.guard");
const Authorization_guard_1 = require("../Roles/Authorization.guard");
const Roles_types_1 = require("../Roles/Roles.types");
const Customers_types_1 = require("../Customers/types/Customers.types");
let VendorsController = class VendorsController {
    constructor(vendorsApplication) {
        this.vendorsApplication = vendorsApplication;
    }
    getVendors(filterDTO) {
        return this.vendorsApplication.getVendors(filterDTO);
    }
    getVendor(vendorId) {
        return this.vendorsApplication.getVendor(vendorId);
    }
    createVendor(vendorDTO) {
        return this.vendorsApplication.createVendor(vendorDTO);
    }
    editVendor(vendorId, vendorDTO) {
        return this.vendorsApplication.editVendor(vendorId, vendorDTO);
    }
    deleteVendor(vendorId) {
        return this.vendorsApplication.deleteVendor(vendorId);
    }
    editOpeningBalance(vendorId, openingBalanceDTO) {
        return this.vendorsApplication.editOpeningBalance(vendorId, openingBalanceDTO);
    }
    validateBulkDeleteVendors(bulkDeleteDto) {
        return this.vendorsApplication.validateBulkDeleteVendors(bulkDeleteDto.ids);
    }
    async bulkDeleteVendors(bulkDeleteDto) {
        return this.vendorsApplication.bulkDeleteVendors(bulkDeleteDto.ids, {
            skipUndeletable: bulkDeleteDto.skipUndeletable ?? false,
        });
    }
};
exports.VendorsController = VendorsController;
__decorate([
    (0, common_1.Get)(),
    (0, RequirePermission_decorator_1.RequirePermission)(Customers_types_1.VendorAction.View, Roles_types_1.AbilitySubject.Vendor),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the vendors.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The vendors have been successfully retrieved.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(VendorsListResponse_dto_1.VendorsListResponseDto) },
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [GetVendorsQuery_dto_1.GetVendorsQueryDto]),
    __metadata("design:returntype", void 0)
], VendorsController.prototype, "getVendors", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(Customers_types_1.VendorAction.View, Roles_types_1.AbilitySubject.Vendor),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the vendor details.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The vendor details have been successfully retrieved.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(VendorResponse_dto_1.VendorResponseDto) },
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], VendorsController.prototype, "getVendor", null);
__decorate([
    (0, common_1.Post)(),
    (0, RequirePermission_decorator_1.RequirePermission)(Customers_types_1.VendorAction.Create, Roles_types_1.AbilitySubject.Vendor),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new vendor.' }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'The vendor has been successfully created.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(VendorResponse_dto_1.VendorResponseDto) },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateVendor_dto_1.CreateVendorDto]),
    __metadata("design:returntype", void 0)
], VendorsController.prototype, "createVendor", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(Customers_types_1.VendorAction.Edit, Roles_types_1.AbilitySubject.Vendor),
    (0, swagger_1.ApiOperation)({ summary: 'Edit the given vendor.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The vendor has been successfully updated.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(VendorResponse_dto_1.VendorResponseDto) },
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, EditVendor_dto_1.EditVendorDto]),
    __metadata("design:returntype", void 0)
], VendorsController.prototype, "editVendor", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(Customers_types_1.VendorAction.Delete, Roles_types_1.AbilitySubject.Vendor),
    (0, swagger_1.ApiOperation)({ summary: 'Delete the given vendor.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The vendor has been successfully deleted.',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], VendorsController.prototype, "deleteVendor", null);
__decorate([
    (0, common_1.Put)(':id/opening-balance'),
    (0, RequirePermission_decorator_1.RequirePermission)(Customers_types_1.VendorAction.Edit, Roles_types_1.AbilitySubject.Vendor),
    (0, swagger_1.ApiOperation)({ summary: 'Edit the given vendor opening balance.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The vendor opening balance has been successfully updated.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(VendorResponse_dto_1.VendorResponseDto) },
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, VendorOpeningBalanceEdit_dto_1.VendorOpeningBalanceEditDto]),
    __metadata("design:returntype", void 0)
], VendorsController.prototype, "editOpeningBalance", null);
__decorate([
    (0, common_1.Post)('validate-bulk-delete'),
    (0, RequirePermission_decorator_1.RequirePermission)(Customers_types_1.VendorAction.Delete, Roles_types_1.AbilitySubject.Vendor),
    (0, swagger_1.ApiOperation)({
        summary: 'Validates which vendors can be deleted and returns counts of deletable and non-deletable vendors.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Validation completed. Returns counts and IDs of deletable and non-deletable vendors.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(BulkDeleteVendors_dto_1.ValidateBulkDeleteVendorsResponseDto) },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkDeleteVendors_dto_1.BulkDeleteVendorsDto]),
    __metadata("design:returntype", Promise)
], VendorsController.prototype, "validateBulkDeleteVendors", null);
__decorate([
    (0, common_1.Post)('bulk-delete'),
    (0, RequirePermission_decorator_1.RequirePermission)(Customers_types_1.VendorAction.Delete, Roles_types_1.AbilitySubject.Vendor),
    (0, swagger_1.ApiOperation)({ summary: 'Deletes multiple vendors in bulk.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The vendors have been successfully deleted.',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkDeleteVendors_dto_1.BulkDeleteVendorsDto]),
    __metadata("design:returntype", Promise)
], VendorsController.prototype, "bulkDeleteVendors", null);
exports.VendorsController = VendorsController = __decorate([
    (0, common_1.Controller)('vendors'),
    (0, swagger_1.ApiTags)('Vendors'),
    (0, swagger_1.ApiExtraModels)(BulkDeleteVendors_dto_1.ValidateBulkDeleteVendorsResponseDto),
    (0, swagger_1.ApiExtraModels)(VendorResponse_dto_1.VendorResponseDto),
    (0, swagger_1.ApiExtraModels)(VendorsListResponse_dto_1.VendorsListResponseDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [VendorsApplication_service_1.VendorsApplication])
], VendorsController);
//# sourceMappingURL=Vendors.controller.js.map