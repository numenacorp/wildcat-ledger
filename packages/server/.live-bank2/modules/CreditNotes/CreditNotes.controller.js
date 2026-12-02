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
exports.CreditNotesController = void 0;
const swagger_1 = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const CreditNoteApplication_service_1 = require("./CreditNoteApplication.service");
const CreditNote_dto_1 = require("./dtos/CreditNote.dto");
const GetCreditNotesQuery_dto_1 = require("./dtos/GetCreditNotesQuery.dto");
const CreditNoteResponse_dto_1 = require("./dtos/CreditNoteResponse.dto");
const CreditNoteStateResponse_dto_1 = require("./dtos/CreditNoteStateResponse.dto");
const PaginatedResults_dto_1 = require("../../common/dtos/PaginatedResults.dto");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const BulkDelete_dto_1 = require("../../common/dtos/BulkDelete.dto");
const accept_type_1 = require("../../constants/accept-type");
const RequirePermission_decorator_1 = require("../Roles/RequirePermission.decorator");
const Permission_guard_1 = require("../Roles/Permission.guard");
const Authorization_guard_1 = require("../Roles/Authorization.guard");
const Roles_types_1 = require("../Roles/Roles.types");
const CreditNotes_types_1 = require("./types/CreditNotes.types");
const CreditNoteMailStateResponse_dto_1 = require("./dtos/CreditNoteMailStateResponse.dto");
const CreditNoteHtmlResponse_dto_1 = require("./dtos/CreditNoteHtmlResponse.dto");
let CreditNotesController = class CreditNotesController {
    constructor(creditNoteApplication) {
        this.creditNoteApplication = creditNoteApplication;
    }
    createCreditNote(creditNoteDTO) {
        return this.creditNoteApplication.createCreditNote(creditNoteDTO);
    }
    getCreditNoteState() {
        return this.creditNoteApplication.getCreditNoteState();
    }
    sendCreditNoteMail(creditNoteId, mailOptions) {
        return this.creditNoteApplication.sendCreditNoteMail(creditNoteId, mailOptions);
    }
    getCreditNoteMail(creditNoteId) {
        return this.creditNoteApplication.getCreditNoteMailState(creditNoteId);
    }
    async getCreditNote(creditNoteId, acceptHeader, res) {
        const accept = acceptHeader ?? '';
        if (accept.includes(accept_type_1.AcceptType.ApplicationPdf)) {
            const [pdfContent, filename] = await this.creditNoteApplication.getCreditNotePdf(creditNoteId);
            res.set({
                'Content-Type': 'application/pdf',
                'Content-Length': pdfContent.length,
                'Content-Disposition': `attachment; filename="${filename}"`,
            });
            res.status(200).send(pdfContent);
        }
        else if (accept.includes(accept_type_1.AcceptType.ApplicationTextHtml)) {
            const htmlContent = await this.creditNoteApplication.getCreditNoteHtml(creditNoteId);
            return { htmlContent };
        }
        else {
            const creditNote = await this.creditNoteApplication.getCreditNote(creditNoteId);
            return creditNote;
        }
    }
    getCreditNotes(creditNotesQuery) {
        return this.creditNoteApplication.getCreditNotes(creditNotesQuery);
    }
    editCreditNote(creditNoteId, creditNoteDTO) {
        return this.creditNoteApplication.editCreditNote(creditNoteId, creditNoteDTO);
    }
    openCreditNote(creditNoteId) {
        return this.creditNoteApplication.openCreditNote(creditNoteId);
    }
    validateBulkDeleteCreditNotes(bulkDeleteDto) {
        return this.creditNoteApplication.validateBulkDeleteCreditNotes(bulkDeleteDto.ids);
    }
    bulkDeleteCreditNotes(bulkDeleteDto) {
        return this.creditNoteApplication.bulkDeleteCreditNotes(bulkDeleteDto.ids, {
            skipUndeletable: bulkDeleteDto.skipUndeletable ?? false,
        });
    }
    deleteCreditNote(creditNoteId) {
        return this.creditNoteApplication.deleteCreditNote(creditNoteId);
    }
};
exports.CreditNotesController = CreditNotesController;
__decorate([
    (0, common_1.Post)(),
    (0, RequirePermission_decorator_1.RequirePermission)(CreditNotes_types_1.CreditNoteAction.Create, Roles_types_1.AbilitySubject.CreditNote),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new credit note' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Credit note successfully created' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Invalid input data' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreditNote_dto_1.CreateCreditNoteDto]),
    __metadata("design:returntype", void 0)
], CreditNotesController.prototype, "createCreditNote", null);
__decorate([
    (0, common_1.Get)('state'),
    (0, RequirePermission_decorator_1.RequirePermission)(CreditNotes_types_1.CreditNoteAction.View, Roles_types_1.AbilitySubject.CreditNote),
    (0, swagger_1.ApiOperation)({ summary: 'Get credit note state' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Returns the credit note state',
        type: CreditNoteStateResponse_dto_1.CreditNoteStateResponseDto,
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CreditNotesController.prototype, "getCreditNoteState", null);
__decorate([
    (0, common_1.Post)(':id/mail'),
    (0, RequirePermission_decorator_1.RequirePermission)(CreditNotes_types_1.CreditNoteAction.Edit, Roles_types_1.AbilitySubject.CreditNote),
    (0, swagger_1.ApiOperation)({ summary: 'Send the given credit note by mail.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The credit note id',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The credit note mail has been queued successfully.',
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], CreditNotesController.prototype, "sendCreditNoteMail", null);
__decorate([
    (0, common_1.Get)(':id/mail'),
    (0, RequirePermission_decorator_1.RequirePermission)(CreditNotes_types_1.CreditNoteAction.View, Roles_types_1.AbilitySubject.CreditNote),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the credit note mail state.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The credit note id',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Retrieves the credit note mail state.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(CreditNoteMailStateResponse_dto_1.CreditNoteMailStateResponseDto) },
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], CreditNotesController.prototype, "getCreditNoteMail", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(CreditNotes_types_1.CreditNoteAction.View, Roles_types_1.AbilitySubject.CreditNote),
    (0, swagger_1.ApiOperation)({ summary: 'Get a specific credit note by ID' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Credit note ID', type: 'number' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Returns the credit note',
        content: {
            'application/json': {
                schema: {
                    $ref: (0, swagger_1.getSchemaPath)(CreditNoteResponse_dto_1.CreditNoteResponseDto),
                },
            },
            'application/json+html': {
                schema: {
                    $ref: (0, swagger_1.getSchemaPath)(CreditNoteHtmlResponse_dto_1.CreditNoteHtmlContentResponseDto),
                },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Credit note not found' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Headers)('accept')),
    __param(2, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, String, Object]),
    __metadata("design:returntype", Promise)
], CreditNotesController.prototype, "getCreditNote", null);
__decorate([
    (0, common_1.Get)(),
    (0, RequirePermission_decorator_1.RequirePermission)(CreditNotes_types_1.CreditNoteAction.View, Roles_types_1.AbilitySubject.CreditNote),
    (0, swagger_1.ApiOperation)({ summary: 'Get all credit notes' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Returns a list of credit notes',
        schema: {
            allOf: [
                { $ref: (0, swagger_1.getSchemaPath)(PaginatedResults_dto_1.PaginatedResponseDto) },
                {
                    properties: {
                        data: {
                            type: 'array',
                            items: { $ref: (0, swagger_1.getSchemaPath)(CreditNoteResponse_dto_1.CreditNoteResponseDto) },
                        },
                    },
                },
            ],
        },
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [GetCreditNotesQuery_dto_1.GetCreditNotesQueryDto]),
    __metadata("design:returntype", void 0)
], CreditNotesController.prototype, "getCreditNotes", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(CreditNotes_types_1.CreditNoteAction.Edit, Roles_types_1.AbilitySubject.CreditNote),
    (0, swagger_1.ApiOperation)({ summary: 'Update a credit note' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Credit note ID', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Credit note successfully updated' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Credit note not found' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Invalid input data' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, CreditNote_dto_1.EditCreditNoteDto]),
    __metadata("design:returntype", void 0)
], CreditNotesController.prototype, "editCreditNote", null);
__decorate([
    (0, common_1.Put)(':id/open'),
    (0, RequirePermission_decorator_1.RequirePermission)(CreditNotes_types_1.CreditNoteAction.Edit, Roles_types_1.AbilitySubject.CreditNote),
    (0, swagger_1.ApiOperation)({ summary: 'Open a credit note' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Credit note ID', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Credit note successfully opened' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Credit note not found' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], CreditNotesController.prototype, "openCreditNote", null);
__decorate([
    (0, common_1.Post)('validate-bulk-delete'),
    (0, RequirePermission_decorator_1.RequirePermission)(CreditNotes_types_1.CreditNoteAction.Delete, Roles_types_1.AbilitySubject.CreditNote),
    (0, swagger_1.ApiOperation)({
        summary: 'Validates which credit notes can be deleted and returns the results.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Validation completed with counts and IDs of deletable and non-deletable credit notes.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(BulkDelete_dto_1.ValidateBulkDeleteResponseDto),
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkDelete_dto_1.BulkDeleteDto]),
    __metadata("design:returntype", Promise)
], CreditNotesController.prototype, "validateBulkDeleteCreditNotes", null);
__decorate([
    (0, common_1.Post)('bulk-delete'),
    (0, RequirePermission_decorator_1.RequirePermission)(CreditNotes_types_1.CreditNoteAction.Delete, Roles_types_1.AbilitySubject.CreditNote),
    (0, swagger_1.ApiOperation)({ summary: 'Deletes multiple credit notes.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Credit notes deleted successfully',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkDelete_dto_1.BulkDeleteDto]),
    __metadata("design:returntype", Promise)
], CreditNotesController.prototype, "bulkDeleteCreditNotes", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(CreditNotes_types_1.CreditNoteAction.Delete, Roles_types_1.AbilitySubject.CreditNote),
    (0, swagger_1.ApiOperation)({ summary: 'Delete a credit note' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Credit note ID', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Credit note successfully deleted' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Credit note not found' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], CreditNotesController.prototype, "deleteCreditNote", null);
exports.CreditNotesController = CreditNotesController = __decorate([
    (0, common_1.Controller)('credit-notes'),
    (0, swagger_1.ApiTags)('Credit Notes'),
    (0, swagger_1.ApiExtraModels)(CreditNoteResponse_dto_1.CreditNoteResponseDto),
    (0, swagger_1.ApiExtraModels)(PaginatedResults_dto_1.PaginatedResponseDto),
    (0, swagger_1.ApiExtraModels)(BulkDelete_dto_1.ValidateBulkDeleteResponseDto),
    (0, swagger_1.ApiExtraModels)(CreditNoteMailStateResponse_dto_1.CreditNoteMailStateResponseDto),
    (0, swagger_1.ApiExtraModels)(CreditNoteHtmlResponse_dto_1.CreditNoteHtmlContentResponseDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [CreditNoteApplication_service_1.CreditNoteApplication])
], CreditNotesController);
//# sourceMappingURL=CreditNotes.controller.js.map