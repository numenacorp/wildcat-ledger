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
exports.ManualJournalsController = void 0;
const common_1 = require("@nestjs/common");
const ManualJournalsApplication_service_1 = require("./ManualJournalsApplication.service");
const swagger_1 = require("@nestjs/swagger");
const ManualJournal_dto_1 = require("./dtos/ManualJournal.dto");
const GetManualJournalsQuery_dto_1 = require("./dtos/GetManualJournalsQuery.dto");
const ManualJournalResponse_dto_1 = require("./dtos/ManualJournalResponse.dto");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const BulkDelete_dto_1 = require("../../common/dtos/BulkDelete.dto");
const RequirePermission_decorator_1 = require("../Roles/RequirePermission.decorator");
const Permission_guard_1 = require("../Roles/Permission.guard");
const Authorization_guard_1 = require("../Roles/Authorization.guard");
const Roles_types_1 = require("../Roles/Roles.types");
const ManualJournals_types_1 = require("./types/ManualJournals.types");
const RequireSubscriptionFeature_decorator_1 = require("../Subscription/decorators/RequireSubscriptionFeature.decorator");
const SubscriptionFeatures_1 = require("../Subscription/SubscriptionFeatures");
let ManualJournalsController = class ManualJournalsController {
    constructor(manualJournalsApplication) {
        this.manualJournalsApplication = manualJournalsApplication;
    }
    validateBulkDeleteManualJournals(bulkDeleteDto) {
        return this.manualJournalsApplication.validateBulkDeleteManualJournals(bulkDeleteDto.ids);
    }
    bulkDeleteManualJournals(bulkDeleteDto) {
        return this.manualJournalsApplication.bulkDeleteManualJournals(bulkDeleteDto.ids, { skipUndeletable: bulkDeleteDto.skipUndeletable ?? false });
    }
    createManualJournal(manualJournalDTO) {
        return this.manualJournalsApplication.createManualJournal(manualJournalDTO);
    }
    editManualJournal(manualJournalId, manualJournalDTO) {
        return this.manualJournalsApplication.editManualJournal(manualJournalId, manualJournalDTO);
    }
    deleteManualJournal(manualJournalId) {
        return this.manualJournalsApplication.deleteManualJournal(manualJournalId);
    }
    publishManualJournal(manualJournalId) {
        return this.manualJournalsApplication.publishManualJournal(manualJournalId);
    }
    getManualJournal(manualJournalId) {
        return this.manualJournalsApplication.getManualJournal(manualJournalId);
    }
    getManualJournals(filterDto) {
        return this.manualJournalsApplication.getManualJournals(filterDto);
    }
};
exports.ManualJournalsController = ManualJournalsController;
__decorate([
    (0, common_1.Post)('validate-bulk-delete'),
    (0, RequirePermission_decorator_1.RequirePermission)(ManualJournals_types_1.ManualJournalAction.Delete, Roles_types_1.AbilitySubject.ManualJournal),
    (0, swagger_1.ApiOperation)({
        summary: 'Validate which manual journals can be deleted and return the results.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Validation completed with counts and IDs of deletable and non-deletable manual journals.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(BulkDelete_dto_1.ValidateBulkDeleteResponseDto),
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkDelete_dto_1.BulkDeleteDto]),
    __metadata("design:returntype", Promise)
], ManualJournalsController.prototype, "validateBulkDeleteManualJournals", null);
__decorate([
    (0, common_1.Post)('bulk-delete'),
    (0, RequirePermission_decorator_1.RequirePermission)(ManualJournals_types_1.ManualJournalAction.Delete, Roles_types_1.AbilitySubject.ManualJournal),
    (0, swagger_1.ApiOperation)({ summary: 'Deletes multiple manual journals.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Manual journals deleted successfully',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkDelete_dto_1.BulkDeleteDto]),
    __metadata("design:returntype", Promise)
], ManualJournalsController.prototype, "bulkDeleteManualJournals", null);
__decorate([
    (0, common_1.Post)(),
    (0, RequirePermission_decorator_1.RequirePermission)(ManualJournals_types_1.ManualJournalAction.Create, Roles_types_1.AbilitySubject.ManualJournal),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new manual journal.' }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'The manual journal has been successfully created.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(ManualJournalResponse_dto_1.ManualJournalResponseDto) },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ManualJournal_dto_1.CreateManualJournalDto]),
    __metadata("design:returntype", void 0)
], ManualJournalsController.prototype, "createManualJournal", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(ManualJournals_types_1.ManualJournalAction.Edit, Roles_types_1.AbilitySubject.ManualJournal),
    (0, swagger_1.ApiOperation)({ summary: 'Edit the given manual journal.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The manual journal has been successfully edited.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(ManualJournalResponse_dto_1.ManualJournalResponseDto) },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The manual journal not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The manual journal id',
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, ManualJournal_dto_1.EditManualJournalDto]),
    __metadata("design:returntype", void 0)
], ManualJournalsController.prototype, "editManualJournal", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(ManualJournals_types_1.ManualJournalAction.Delete, Roles_types_1.AbilitySubject.ManualJournal),
    (0, swagger_1.ApiOperation)({ summary: 'Delete the given manual journal.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The manual journal has been successfully deleted.',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The manual journal not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The manual journal id',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ManualJournalsController.prototype, "deleteManualJournal", null);
__decorate([
    (0, common_1.Patch)(':id/publish'),
    (0, RequirePermission_decorator_1.RequirePermission)(ManualJournals_types_1.ManualJournalAction.Edit, Roles_types_1.AbilitySubject.ManualJournal),
    (0, swagger_1.ApiOperation)({ summary: 'Publish the given manual journal.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The manual journal has been successfully published.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(ManualJournalResponse_dto_1.ManualJournalResponseDto),
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The manual journal not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The manual journal id',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ManualJournalsController.prototype, "publishManualJournal", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(ManualJournals_types_1.ManualJournalAction.View, Roles_types_1.AbilitySubject.ManualJournal),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the manual journal details.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The manual journal details have been successfully retrieved.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(ManualJournalResponse_dto_1.ManualJournalResponseDto),
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The manual journal not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The manual journal id',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ManualJournalsController.prototype, "getManualJournal", null);
__decorate([
    (0, common_1.Get)(),
    (0, RequirePermission_decorator_1.RequirePermission)(ManualJournals_types_1.ManualJournalAction.View, Roles_types_1.AbilitySubject.ManualJournal),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the manual journals paginated list.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The manual journal details have been successfully retrieved.',
        schema: {
            type: 'array',
            items: {
                $ref: (0, swagger_1.getSchemaPath)(ManualJournalResponse_dto_1.ManualJournalResponseDto),
            },
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The manual journal not found.' }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [GetManualJournalsQuery_dto_1.GetManualJournalsQueryDto]),
    __metadata("design:returntype", void 0)
], ManualJournalsController.prototype, "getManualJournals", null);
exports.ManualJournalsController = ManualJournalsController = __decorate([
    (0, common_1.Controller)('manual-journals'),
    (0, swagger_1.ApiTags)('Manual Journals'),
    (0, RequireSubscriptionFeature_decorator_1.RequireSubscriptionFeature)(SubscriptionFeatures_1.SubscriptionFeature.ManualJournals),
    (0, swagger_1.ApiExtraModels)(ManualJournalResponse_dto_1.ManualJournalResponseDto),
    (0, swagger_1.ApiExtraModels)(BulkDelete_dto_1.ValidateBulkDeleteResponseDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [ManualJournalsApplication_service_1.ManualJournalsApplication])
], ManualJournalsController);
//# sourceMappingURL=ManualJournals.controller.js.map