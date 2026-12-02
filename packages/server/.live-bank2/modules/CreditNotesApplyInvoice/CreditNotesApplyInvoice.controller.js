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
exports.CreditNotesApplyInvoiceController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const GetCreditNoteAssociatedAppliedInvoices_service_1 = require("./queries/GetCreditNoteAssociatedAppliedInvoices.service");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const RequirePermission_decorator_1 = require("../Roles/RequirePermission.decorator");
const Permission_guard_1 = require("../Roles/Permission.guard");
const Authorization_guard_1 = require("../Roles/Authorization.guard");
const Roles_types_1 = require("../Roles/Roles.types");
const CreditNotes_types_1 = require("../CreditNotes/types/CreditNotes.types");
const GetCreditNoteAssociatedInvoicesToApply_service_1 = require("./queries/GetCreditNoteAssociatedInvoicesToApply.service");
const CreditNoteApplyToInvoices_service_1 = require("./commands/CreditNoteApplyToInvoices.service");
const DeleteCreditNoteApplyToInvoices_service_1 = require("./commands/DeleteCreditNoteApplyToInvoices.service");
const ApplyCreditNoteToInvoices_dto_1 = require("./dtos/ApplyCreditNoteToInvoices.dto");
const AppliedCreditNoteInvoiceResponse_dto_1 = require("./dtos/AppliedCreditNoteInvoiceResponse.dto");
const CreditNoteInvoiceToApplyResponse_dto_1 = require("./dtos/CreditNoteInvoiceToApplyResponse.dto");
let CreditNotesApplyInvoiceController = class CreditNotesApplyInvoiceController {
    constructor(getCreditNoteAssociatedAppliedInvoicesService, getCreditNoteAssociatedInvoicesToApplyService, creditNoteApplyToInvoicesService, deleteCreditNoteApplyToInvoicesService) {
        this.getCreditNoteAssociatedAppliedInvoicesService = getCreditNoteAssociatedAppliedInvoicesService;
        this.getCreditNoteAssociatedInvoicesToApplyService = getCreditNoteAssociatedInvoicesToApplyService;
        this.creditNoteApplyToInvoicesService = creditNoteApplyToInvoicesService;
        this.deleteCreditNoteApplyToInvoicesService = deleteCreditNoteApplyToInvoicesService;
    }
    appliedCreditNoteToInvoices(creditNoteId) {
        return this.getCreditNoteAssociatedAppliedInvoicesService.getCreditAssociatedAppliedInvoices(creditNoteId);
    }
    getCreditNoteAssociatedInvoicesToApply(creditNoteId) {
        return this.getCreditNoteAssociatedInvoicesToApplyService.getCreditAssociatedInvoicesToApply(creditNoteId);
    }
    applyCreditNoteToInvoices(creditNoteId, applyDto) {
        return this.creditNoteApplyToInvoicesService.applyCreditNoteToInvoices(creditNoteId, applyDto);
    }
    deleteApplyCreditNoteToInvoices(applyCreditToInvoicesId) {
        return this.deleteCreditNoteApplyToInvoicesService.deleteApplyCreditNoteToInvoices(applyCreditToInvoicesId);
    }
};
exports.CreditNotesApplyInvoiceController = CreditNotesApplyInvoiceController;
__decorate([
    (0, common_1.Get)(':creditNoteId/applied-invoices'),
    (0, RequirePermission_decorator_1.RequirePermission)(CreditNotes_types_1.CreditNoteAction.View, Roles_types_1.AbilitySubject.CreditNote),
    (0, swagger_1.ApiOperation)({ summary: 'Applied credit note to invoices' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Credit note successfully applied to invoices',
        schema: {
            type: 'array',
            items: { $ref: (0, swagger_1.getSchemaPath)(AppliedCreditNoteInvoiceResponse_dto_1.AppliedCreditNoteInvoiceResponseDto) },
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Credit note not found' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Invalid input data' }),
    __param(0, (0, common_1.Param)('creditNoteId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], CreditNotesApplyInvoiceController.prototype, "appliedCreditNoteToInvoices", null);
__decorate([
    (0, common_1.Get)(':creditNoteId/apply-invoices'),
    (0, RequirePermission_decorator_1.RequirePermission)(CreditNotes_types_1.CreditNoteAction.View, Roles_types_1.AbilitySubject.CreditNote),
    (0, swagger_1.ApiOperation)({ summary: 'Get credit note associated invoices to apply' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Credit note associated invoices to apply',
        schema: {
            type: 'array',
            items: { $ref: (0, swagger_1.getSchemaPath)(CreditNoteInvoiceToApplyResponse_dto_1.CreditNoteInvoiceToApplyResponseDto) },
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Credit note not found' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Invalid input data' }),
    __param(0, (0, common_1.Param)('creditNoteId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], CreditNotesApplyInvoiceController.prototype, "getCreditNoteAssociatedInvoicesToApply", null);
__decorate([
    (0, common_1.Post)(':creditNoteId/apply-invoices'),
    (0, RequirePermission_decorator_1.RequirePermission)(CreditNotes_types_1.CreditNoteAction.Edit, Roles_types_1.AbilitySubject.CreditNote),
    (0, swagger_1.ApiOperation)({ summary: 'Apply credit note to invoices' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Credit note successfully applied to invoices',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Credit note not found' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Invalid input data' }),
    __param(0, (0, common_1.Param)('creditNoteId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, ApplyCreditNoteToInvoices_dto_1.ApplyCreditNoteToInvoicesDto]),
    __metadata("design:returntype", void 0)
], CreditNotesApplyInvoiceController.prototype, "applyCreditNoteToInvoices", null);
__decorate([
    (0, common_1.Delete)('applied-invoices/:applyCreditToInvoicesId'),
    (0, RequirePermission_decorator_1.RequirePermission)(CreditNotes_types_1.CreditNoteAction.Edit, Roles_types_1.AbilitySubject.CreditNote),
    (0, swagger_1.ApiOperation)({ summary: 'Delete applied credit note to invoice' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Credit note application successfully deleted',
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Credit note application not found',
    }),
    __param(0, (0, common_1.Param)('applyCreditToInvoicesId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], CreditNotesApplyInvoiceController.prototype, "deleteApplyCreditNoteToInvoices", null);
exports.CreditNotesApplyInvoiceController = CreditNotesApplyInvoiceController = __decorate([
    (0, common_1.Controller)('credit-notes'),
    (0, swagger_1.ApiTags)('Credit Notes Apply Invoice'),
    (0, swagger_1.ApiExtraModels)(AppliedCreditNoteInvoiceResponse_dto_1.AppliedCreditNoteInvoiceResponseDto, CreditNoteInvoiceToApplyResponse_dto_1.CreditNoteInvoiceToApplyResponseDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [GetCreditNoteAssociatedAppliedInvoices_service_1.GetCreditNoteAssociatedAppliedInvoices,
        GetCreditNoteAssociatedInvoicesToApply_service_1.GetCreditNoteAssociatedInvoicesToApply,
        CreditNoteApplyToInvoices_service_1.CreditNoteApplyToInvoices,
        DeleteCreditNoteApplyToInvoices_service_1.DeleteCreditNoteApplyToInvoices])
], CreditNotesApplyInvoiceController);
//# sourceMappingURL=CreditNotesApplyInvoice.controller.js.map