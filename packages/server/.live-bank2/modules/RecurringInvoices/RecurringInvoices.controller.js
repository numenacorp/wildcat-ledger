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
exports.RecurringInvoicesController = void 0;
const common_1 = require("@nestjs/common");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const swagger_1 = require("@nestjs/swagger");
const PaginatedResults_dto_1 = require("../../common/dtos/PaginatedResults.dto");
const RequirePermission_decorator_1 = require("../Roles/RequirePermission.decorator");
const Permission_guard_1 = require("../Roles/Permission.guard");
const Authorization_guard_1 = require("../Roles/Authorization.guard");
const Roles_types_1 = require("../Roles/Roles.types");
const SaleInvoiceResponse_dto_1 = require("../SaleInvoices/dtos/SaleInvoiceResponse.dto");
const RecurringInvoices_application_1 = require("./RecurringInvoices.application");
const RecurringInvoice_dto_1 = require("./dtos/RecurringInvoice.dto");
const GetRecurringInvoicesQuery_dto_1 = require("./dtos/GetRecurringInvoicesQuery.dto");
const GetRecurringInvoiceInvoicesQuery_dto_1 = require("./dtos/GetRecurringInvoiceInvoicesQuery.dto");
const RecurringInvoiceResponse_dto_1 = require("./dtos/RecurringInvoiceResponse.dto");
const RecurringInvoiceState_dto_1 = require("./dtos/RecurringInvoiceState.dto");
const RecurringInvoice_types_1 = require("./RecurringInvoice.types");
let RecurringInvoicesController = class RecurringInvoicesController {
    constructor(recurringInvoicesApplication) {
        this.recurringInvoicesApplication = recurringInvoicesApplication;
    }
    createRecurringInvoice(recurringInvoiceDTO) {
        return this.recurringInvoicesApplication.createRecurringInvoice(recurringInvoiceDTO);
    }
    getRecurringInvoices(filterDTO) {
        return this.recurringInvoicesApplication.getRecurringInvoices(filterDTO);
    }
    getRecurringInvoiceState() {
        return this.recurringInvoicesApplication.getRecurringInvoiceState();
    }
    getRecurringInvoice(id) {
        return this.recurringInvoicesApplication.getRecurringInvoice(id);
    }
    editRecurringInvoice(id, recurringInvoiceDTO) {
        return this.recurringInvoicesApplication.editRecurringInvoice(id, recurringInvoiceDTO);
    }
    deleteRecurringInvoice(id) {
        return this.recurringInvoicesApplication.deleteRecurringInvoice(id);
    }
    pauseRecurringInvoice(id) {
        return this.recurringInvoicesApplication.pauseRecurringInvoice(id);
    }
    resumeRecurringInvoice(id) {
        return this.recurringInvoicesApplication.resumeRecurringInvoice(id);
    }
    generateRecurringInvoice(id) {
        return this.recurringInvoicesApplication.generateNow(id);
    }
    getRecurringInvoiceInvoices(id, query) {
        return this.recurringInvoicesApplication.getRecurringInvoiceInvoices(id, query);
    }
};
exports.RecurringInvoicesController = RecurringInvoicesController;
__decorate([
    (0, common_1.Post)(),
    (0, RequirePermission_decorator_1.RequirePermission)(RecurringInvoice_types_1.RecurringInvoiceAction.Create, Roles_types_1.AbilitySubject.RecurringInvoice),
    (0, swagger_1.ApiOperation)({ summary: 'Creates a new recurring invoice profile.' }),
    (0, swagger_1.ApiBody)({ type: RecurringInvoice_dto_1.CreateRecurringInvoiceDto }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'The recurring invoice has been created.',
        type: RecurringInvoiceResponse_dto_1.RecurringInvoiceResponseDto,
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [RecurringInvoice_dto_1.CreateRecurringInvoiceDto]),
    __metadata("design:returntype", void 0)
], RecurringInvoicesController.prototype, "createRecurringInvoice", null);
__decorate([
    (0, common_1.Get)(),
    (0, RequirePermission_decorator_1.RequirePermission)(RecurringInvoice_types_1.RecurringInvoiceAction.View, Roles_types_1.AbilitySubject.RecurringInvoice),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves recurring invoice profiles.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The recurring invoices have been retrieved.',
        schema: {
            allOf: [
                { $ref: (0, swagger_1.getSchemaPath)(PaginatedResults_dto_1.PaginatedResponseDto) },
                {
                    properties: {
                        data: {
                            type: 'array',
                            items: { $ref: (0, swagger_1.getSchemaPath)(RecurringInvoiceResponse_dto_1.RecurringInvoiceResponseDto) },
                        },
                    },
                },
            ],
        },
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [GetRecurringInvoicesQuery_dto_1.GetRecurringInvoicesQueryDto]),
    __metadata("design:returntype", void 0)
], RecurringInvoicesController.prototype, "getRecurringInvoices", null);
__decorate([
    (0, common_1.Get)('state'),
    (0, RequirePermission_decorator_1.RequirePermission)(RecurringInvoice_types_1.RecurringInvoiceAction.View, Roles_types_1.AbilitySubject.RecurringInvoice),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the recurring invoice form state.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The recurring invoice state has been retrieved.',
        type: RecurringInvoiceState_dto_1.RecurringInvoiceStateResponseDto,
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], RecurringInvoicesController.prototype, "getRecurringInvoiceState", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(RecurringInvoice_types_1.RecurringInvoiceAction.View, Roles_types_1.AbilitySubject.RecurringInvoice),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the given recurring invoice.' }),
    (0, swagger_1.ApiParam)({ name: 'id', required: true, type: Number }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The recurring invoice has been retrieved.',
        type: RecurringInvoiceResponse_dto_1.RecurringInvoiceResponseDto,
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], RecurringInvoicesController.prototype, "getRecurringInvoice", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(RecurringInvoice_types_1.RecurringInvoiceAction.Edit, Roles_types_1.AbilitySubject.RecurringInvoice),
    (0, swagger_1.ApiOperation)({ summary: 'Edits the given recurring invoice.' }),
    (0, swagger_1.ApiParam)({ name: 'id', required: true, type: Number }),
    (0, swagger_1.ApiBody)({ type: RecurringInvoice_dto_1.EditRecurringInvoiceDto }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The recurring invoice has been updated.',
        type: RecurringInvoiceResponse_dto_1.RecurringInvoiceResponseDto,
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, RecurringInvoice_dto_1.EditRecurringInvoiceDto]),
    __metadata("design:returntype", void 0)
], RecurringInvoicesController.prototype, "editRecurringInvoice", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(RecurringInvoice_types_1.RecurringInvoiceAction.Delete, Roles_types_1.AbilitySubject.RecurringInvoice),
    (0, swagger_1.ApiOperation)({ summary: 'Deletes the given recurring invoice.' }),
    (0, swagger_1.ApiParam)({ name: 'id', required: true, type: Number }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The recurring invoice has been deleted.',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], RecurringInvoicesController.prototype, "deleteRecurringInvoice", null);
__decorate([
    (0, common_1.Post)(':id/pause'),
    (0, RequirePermission_decorator_1.RequirePermission)(RecurringInvoice_types_1.RecurringInvoiceAction.Edit, Roles_types_1.AbilitySubject.RecurringInvoice),
    (0, swagger_1.ApiOperation)({ summary: 'Pauses the given recurring invoice.' }),
    (0, swagger_1.ApiParam)({ name: 'id', required: true, type: Number }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The recurring invoice has been paused.',
        type: RecurringInvoiceResponse_dto_1.RecurringInvoiceResponseDto,
    }),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], RecurringInvoicesController.prototype, "pauseRecurringInvoice", null);
__decorate([
    (0, common_1.Post)(':id/resume'),
    (0, RequirePermission_decorator_1.RequirePermission)(RecurringInvoice_types_1.RecurringInvoiceAction.Edit, Roles_types_1.AbilitySubject.RecurringInvoice),
    (0, swagger_1.ApiOperation)({ summary: 'Resumes the given recurring invoice.' }),
    (0, swagger_1.ApiParam)({ name: 'id', required: true, type: Number }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The recurring invoice has been resumed.',
        type: RecurringInvoiceResponse_dto_1.RecurringInvoiceResponseDto,
    }),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], RecurringInvoicesController.prototype, "resumeRecurringInvoice", null);
__decorate([
    (0, common_1.Post)(':id/generate'),
    (0, RequirePermission_decorator_1.RequirePermission)(RecurringInvoice_types_1.RecurringInvoiceAction.Edit, Roles_types_1.AbilitySubject.RecurringInvoice),
    (0, swagger_1.ApiOperation)({
        summary: 'Generates an extra invoice immediately without rescheduling.',
    }),
    (0, swagger_1.ApiParam)({ name: 'id', required: true, type: Number }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The invoice has been generated.',
        type: SaleInvoiceResponse_dto_1.SaleInvoiceResponseDto,
    }),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], RecurringInvoicesController.prototype, "generateRecurringInvoice", null);
__decorate([
    (0, common_1.Get)(':id/invoices'),
    (0, RequirePermission_decorator_1.RequirePermission)(RecurringInvoice_types_1.RecurringInvoiceAction.View, Roles_types_1.AbilitySubject.RecurringInvoice),
    (0, swagger_1.ApiOperation)({
        summary: 'Retrieves the invoices generated by the recurring profile.',
    }),
    (0, swagger_1.ApiParam)({ name: 'id', required: true, type: Number }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The generated invoices have been retrieved.',
        schema: {
            allOf: [
                { $ref: (0, swagger_1.getSchemaPath)(PaginatedResults_dto_1.PaginatedResponseDto) },
                {
                    properties: {
                        data: {
                            type: 'array',
                            items: { $ref: (0, swagger_1.getSchemaPath)(SaleInvoiceResponse_dto_1.SaleInvoiceResponseDto) },
                        },
                    },
                },
            ],
        },
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, GetRecurringInvoiceInvoicesQuery_dto_1.GetRecurringInvoiceInvoicesQueryDto]),
    __metadata("design:returntype", void 0)
], RecurringInvoicesController.prototype, "getRecurringInvoiceInvoices", null);
exports.RecurringInvoicesController = RecurringInvoicesController = __decorate([
    (0, common_1.Controller)('recurring-invoices'),
    (0, swagger_1.ApiTags)('Recurring Invoices'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, swagger_1.ApiExtraModels)(RecurringInvoiceResponse_dto_1.RecurringInvoiceResponseDto),
    (0, swagger_1.ApiExtraModels)(RecurringInvoiceState_dto_1.RecurringInvoiceStateResponseDto),
    (0, swagger_1.ApiExtraModels)(PaginatedResults_dto_1.PaginatedResponseDto),
    (0, swagger_1.ApiExtraModels)(SaleInvoiceResponse_dto_1.SaleInvoiceResponseDto),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [RecurringInvoices_application_1.RecurringInvoicesApplication])
], RecurringInvoicesController);
//# sourceMappingURL=RecurringInvoices.controller.js.map