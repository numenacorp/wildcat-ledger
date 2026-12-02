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
exports.VendorCreditsRefundController = void 0;
const common_1 = require("@nestjs/common");
const VendorCreditsRefund_application_1 = require("./VendorCreditsRefund.application");
const swagger_1 = require("@nestjs/swagger");
const RefundVendorCredit_dto_1 = require("./dtos/RefundVendorCredit.dto");
const RefundVendorCreditResponse_dto_1 = require("./dtos/RefundVendorCreditResponse.dto");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const RequirePermission_decorator_1 = require("../Roles/RequirePermission.decorator");
const Permission_guard_1 = require("../Roles/Permission.guard");
const Authorization_guard_1 = require("../Roles/Authorization.guard");
const Roles_types_1 = require("../Roles/Roles.types");
const VendorCredit_types_1 = require("../VendorCredit/types/VendorCredit.types");
let VendorCreditsRefundController = class VendorCreditsRefundController {
    constructor(vendorCreditsRefundApplication) {
        this.vendorCreditsRefundApplication = vendorCreditsRefundApplication;
    }
    getRefundVendorCreditTransaction(refundCreditId) {
        return this.vendorCreditsRefundApplication.getRefundVendorCreditTransaction(Number(refundCreditId));
    }
    getVendorCreditRefunds(vendorCreditId) {
        return this.vendorCreditsRefundApplication.getVendorCreditRefunds(Number(vendorCreditId));
    }
    async createRefundVendorCredit(vendorCreditId, refundVendorCreditDTO) {
        return this.vendorCreditsRefundApplication.createRefundVendorCredit(Number(vendorCreditId), refundVendorCreditDTO);
    }
    async deleteRefundVendorCredit(refundCreditId) {
        return this.vendorCreditsRefundApplication.deleteRefundVendorCredit(Number(refundCreditId));
    }
};
exports.VendorCreditsRefundController = VendorCreditsRefundController;
__decorate([
    (0, common_1.Get)('refunds/:refundCreditId'),
    (0, RequirePermission_decorator_1.RequirePermission)(VendorCredit_types_1.VendorCreditAction.View, Roles_types_1.AbilitySubject.VendorCredit),
    (0, swagger_1.ApiOperation)({
        summary: 'Retrieve a refund vendor credit transaction by id.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The refund vendor credit transaction has been successfully retrieved.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(RefundVendorCreditResponse_dto_1.RefundVendorCreditResponseDto),
        },
    }),
    __param(0, (0, common_1.Param)('refundCreditId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], VendorCreditsRefundController.prototype, "getRefundVendorCreditTransaction", null);
__decorate([
    (0, common_1.Get)(':vendorCreditId/refund'),
    (0, RequirePermission_decorator_1.RequirePermission)(VendorCredit_types_1.VendorCreditAction.View, Roles_types_1.AbilitySubject.VendorCredit),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieve the vendor credit refunds graph.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The vendor credit refunds have been successfully retrieved.',
        schema: {
            type: 'array',
            items: { $ref: (0, swagger_1.getSchemaPath)(RefundVendorCreditResponse_dto_1.RefundVendorCreditResponseDto) },
        },
    }),
    __param(0, (0, common_1.Param)('vendorCreditId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], VendorCreditsRefundController.prototype, "getVendorCreditRefunds", null);
__decorate([
    (0, common_1.Post)(':vendorCreditId/refund'),
    (0, RequirePermission_decorator_1.RequirePermission)(VendorCredit_types_1.VendorCreditAction.Refund, Roles_types_1.AbilitySubject.VendorCredit),
    (0, swagger_1.ApiOperation)({ summary: 'Create a refund for the given vendor credit.' }),
    __param(0, (0, common_1.Param)('vendorCreditId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, RefundVendorCredit_dto_1.RefundVendorCreditDto]),
    __metadata("design:returntype", Promise)
], VendorCreditsRefundController.prototype, "createRefundVendorCredit", null);
__decorate([
    (0, common_1.Delete)('refunds/:refundCreditId'),
    (0, RequirePermission_decorator_1.RequirePermission)(VendorCredit_types_1.VendorCreditAction.Refund, Roles_types_1.AbilitySubject.VendorCredit),
    (0, swagger_1.ApiOperation)({ summary: 'Delete a refund for the given vendor credit.' }),
    __param(0, (0, common_1.Param)('refundCreditId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], VendorCreditsRefundController.prototype, "deleteRefundVendorCredit", null);
exports.VendorCreditsRefundController = VendorCreditsRefundController = __decorate([
    (0, common_1.Controller)('vendor-credits'),
    (0, swagger_1.ApiTags)('Vendor Credits Refunds'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, swagger_1.ApiExtraModels)(RefundVendorCreditResponse_dto_1.RefundVendorCreditResponseDto),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [VendorCreditsRefund_application_1.VendorCreditsRefundApplication])
], VendorCreditsRefundController);
//# sourceMappingURL=VendorCreditsRefund.controller.js.map