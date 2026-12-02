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
exports.VendorCreditApplyBillsController = void 0;
const common_1 = require("@nestjs/common");
const VendorCreditApplyBillsApplication_service_1 = require("./VendorCreditApplyBillsApplication.service");
const swagger_1 = require("@nestjs/swagger");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const ApplyVendorCreditToBills_dto_1 = require("./dtos/ApplyVendorCreditToBills.dto");
const VendorCreditAppliedBillResponse_dto_1 = require("./dtos/VendorCreditAppliedBillResponse.dto");
const VendorCreditBillToApplyResponse_dto_1 = require("./dtos/VendorCreditBillToApplyResponse.dto");
const RequirePermission_decorator_1 = require("../Roles/RequirePermission.decorator");
const Permission_guard_1 = require("../Roles/Permission.guard");
const Authorization_guard_1 = require("../Roles/Authorization.guard");
const Roles_types_1 = require("../Roles/Roles.types");
const VendorCredit_types_1 = require("../VendorCredit/types/VendorCredit.types");
let VendorCreditApplyBillsController = class VendorCreditApplyBillsController {
    constructor(vendorCreditApplyBillsApplication) {
        this.vendorCreditApplyBillsApplication = vendorCreditApplyBillsApplication;
    }
    async getVendorCreditToApplyBills(vendorCreditId) {
        return this.vendorCreditApplyBillsApplication.getVendorCreditToApplyBills(vendorCreditId);
    }
    async applyVendorCreditToBills(vendorCreditId, applyCreditToBillsDTO) {
        return this.vendorCreditApplyBillsApplication.applyVendorCreditToBills(vendorCreditId, applyCreditToBillsDTO);
    }
    async deleteAppliedBillToVendorCredit(vendorCreditAppliedBillId) {
        return this.vendorCreditApplyBillsApplication.deleteAppliedBillToVendorCredit(vendorCreditAppliedBillId);
    }
    async getAppliedBillsToVendorCredit(vendorCreditId) {
        return this.vendorCreditApplyBillsApplication.getAppliedBillsToVendorCredit(vendorCreditId);
    }
};
exports.VendorCreditApplyBillsController = VendorCreditApplyBillsController;
__decorate([
    (0, common_1.Get)(':vendorCreditId/bills-to-apply'),
    (0, RequirePermission_decorator_1.RequirePermission)(VendorCredit_types_1.VendorCreditAction.View, Roles_types_1.AbilitySubject.VendorCredit),
    (0, swagger_1.ApiOperation)({
        summary: 'Get bills that can be applied with this vendor credit.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Bills that can be applied with this vendor credit.',
        schema: {
            type: 'array',
            items: { $ref: (0, swagger_1.getSchemaPath)(VendorCreditBillToApplyResponse_dto_1.VendorCreditBillToApplyResponseDto) },
        },
    }),
    __param(0, (0, common_1.Param)('vendorCreditId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], VendorCreditApplyBillsController.prototype, "getVendorCreditToApplyBills", null);
__decorate([
    (0, common_1.Post)(':vendorCreditId/apply-to-bills'),
    (0, RequirePermission_decorator_1.RequirePermission)(VendorCredit_types_1.VendorCreditAction.Edit, Roles_types_1.AbilitySubject.VendorCredit),
    (0, swagger_1.ApiOperation)({ summary: 'Apply vendor credit to the given bills.' }),
    (0, swagger_1.ApiBody)({ type: ApplyVendorCreditToBills_dto_1.ApplyVendorCreditToBillsDto }),
    __param(0, (0, common_1.Param)('vendorCreditId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, ApplyVendorCreditToBills_dto_1.ApplyVendorCreditToBillsDto]),
    __metadata("design:returntype", Promise)
], VendorCreditApplyBillsController.prototype, "applyVendorCreditToBills", null);
__decorate([
    (0, common_1.Delete)('applied-bills/:vendorCreditAppliedBillId'),
    (0, RequirePermission_decorator_1.RequirePermission)(VendorCredit_types_1.VendorCreditAction.Edit, Roles_types_1.AbilitySubject.VendorCredit),
    (0, swagger_1.ApiOperation)({ summary: 'Remove an applied bill from the vendor credit.' }),
    __param(0, (0, common_1.Param)('vendorCreditAppliedBillId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], VendorCreditApplyBillsController.prototype, "deleteAppliedBillToVendorCredit", null);
__decorate([
    (0, common_1.Get)(':vendorCreditId/applied-bills'),
    (0, RequirePermission_decorator_1.RequirePermission)(VendorCredit_types_1.VendorCreditAction.View, Roles_types_1.AbilitySubject.VendorCredit),
    (0, swagger_1.ApiOperation)({ summary: 'Get bills already applied to this vendor credit.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The bills applied to the vendor credit have been successfully retrieved.',
        schema: {
            type: 'array',
            items: { $ref: (0, swagger_1.getSchemaPath)(VendorCreditAppliedBillResponse_dto_1.VendorCreditAppliedBillResponseDto) },
        },
    }),
    __param(0, (0, common_1.Param)('vendorCreditId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], VendorCreditApplyBillsController.prototype, "getAppliedBillsToVendorCredit", null);
exports.VendorCreditApplyBillsController = VendorCreditApplyBillsController = __decorate([
    (0, common_1.Controller)('vendor-credits'),
    (0, swagger_1.ApiTags)('Vendor Credits Apply Bills'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, swagger_1.ApiExtraModels)(VendorCreditAppliedBillResponse_dto_1.VendorCreditAppliedBillResponseDto, VendorCreditBillToApplyResponse_dto_1.VendorCreditBillToApplyResponseDto),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [VendorCreditApplyBillsApplication_service_1.VendorCreditApplyBillsApplicationService])
], VendorCreditApplyBillsController);
//# sourceMappingURL=VendorCreditApplyBills.controller.js.map