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
exports.CreditNoteRefundsController = void 0;
const swagger_1 = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const CreditNotesRefundsApplication_service_1 = require("./CreditNotesRefundsApplication.service");
const CreditNoteRefund_dto_1 = require("./dto/CreditNoteRefund.dto");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const RequirePermission_decorator_1 = require("../Roles/RequirePermission.decorator");
const Permission_guard_1 = require("../Roles/Permission.guard");
const Authorization_guard_1 = require("../Roles/Authorization.guard");
const Roles_types_1 = require("../Roles/Roles.types");
const CreditNotes_types_1 = require("../CreditNotes/types/CreditNotes.types");
const RefundCreditNoteResponse_dto_1 = require("./dto/RefundCreditNoteResponse.dto");
let CreditNoteRefundsController = class CreditNoteRefundsController {
    constructor(creditNotesRefundsApplication) {
        this.creditNotesRefundsApplication = creditNotesRefundsApplication;
    }
    getCreditNoteRefunds(creditNoteId) {
        return this.creditNotesRefundsApplication.getCreditNoteRefunds(creditNoteId);
    }
    getRefundCreditNoteTransaction(refundCreditId) {
        return this.creditNotesRefundsApplication.getRefundCreditNoteTransaction(refundCreditId);
    }
    createRefundCreditNote(creditNoteId, creditNoteDTO) {
        return this.creditNotesRefundsApplication.createRefundCreditNote(creditNoteId, creditNoteDTO);
    }
    deleteRefundCreditNote(refundCreditId) {
        return this.creditNotesRefundsApplication.deleteRefundCreditNote(refundCreditId);
    }
};
exports.CreditNoteRefundsController = CreditNoteRefundsController;
__decorate([
    (0, common_1.Get)(':creditNoteId/refunds'),
    (0, RequirePermission_decorator_1.RequirePermission)(CreditNotes_types_1.CreditNoteAction.View, Roles_types_1.AbilitySubject.CreditNote),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieve the credit note graph.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Credit note refunds retrieved successfully.',
        schema: {
            type: 'array',
            items: { $ref: (0, swagger_1.getSchemaPath)(RefundCreditNoteResponse_dto_1.RefundCreditNoteResponseDto) },
        },
    }),
    __param(0, (0, common_1.Param)('creditNoteId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], CreditNoteRefundsController.prototype, "getCreditNoteRefunds", null);
__decorate([
    (0, common_1.Get)('refunds/:refundCreditId'),
    (0, RequirePermission_decorator_1.RequirePermission)(CreditNotes_types_1.CreditNoteAction.View, Roles_types_1.AbilitySubject.CreditNote),
    (0, swagger_1.ApiOperation)({
        summary: 'Retrieve a refund transaction for the given credit note.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Refund credit note transaction retrieved successfully.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(RefundCreditNoteResponse_dto_1.RefundCreditNoteResponseDto),
        },
    }),
    __param(0, (0, common_1.Param)('refundCreditId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], CreditNoteRefundsController.prototype, "getRefundCreditNoteTransaction", null);
__decorate([
    (0, common_1.Post)(':creditNoteId/refunds'),
    (0, RequirePermission_decorator_1.RequirePermission)(CreditNotes_types_1.CreditNoteAction.Refund, Roles_types_1.AbilitySubject.CreditNote),
    (0, swagger_1.ApiOperation)({ summary: 'Create a refund for the given credit note.' }),
    __param(0, (0, common_1.Param)('creditNoteId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, CreditNoteRefund_dto_1.CreditNoteRefundDto]),
    __metadata("design:returntype", Promise)
], CreditNoteRefundsController.prototype, "createRefundCreditNote", null);
__decorate([
    (0, common_1.Delete)('refunds/:refundCreditId'),
    (0, RequirePermission_decorator_1.RequirePermission)(CreditNotes_types_1.CreditNoteAction.Refund, Roles_types_1.AbilitySubject.CreditNote),
    (0, swagger_1.ApiOperation)({ summary: 'Delete a refund for the given credit note.' }),
    __param(0, (0, common_1.Param)('refundCreditId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], CreditNoteRefundsController.prototype, "deleteRefundCreditNote", null);
exports.CreditNoteRefundsController = CreditNoteRefundsController = __decorate([
    (0, common_1.Controller)('credit-notes'),
    (0, swagger_1.ApiTags)('Credit Note Refunds'),
    (0, swagger_1.ApiExtraModels)(RefundCreditNoteResponse_dto_1.RefundCreditNoteResponseDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [CreditNotesRefundsApplication_service_1.CreditNotesRefundsApplication])
], CreditNoteRefundsController);
//# sourceMappingURL=CreditNoteRefunds.controller.js.map