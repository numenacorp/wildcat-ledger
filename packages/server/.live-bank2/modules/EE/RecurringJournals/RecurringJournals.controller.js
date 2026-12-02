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
exports.RecurringJournalsController = void 0;
const common_1 = require("@nestjs/common");
const ApiCommonHeaders_1 = require("../../../common/decorators/ApiCommonHeaders");
const swagger_1 = require("@nestjs/swagger");
const PaginatedResults_dto_1 = require("../../../common/dtos/PaginatedResults.dto");
const RequirePermission_decorator_1 = require("../../Roles/RequirePermission.decorator");
const Permission_guard_1 = require("../../Roles/Permission.guard");
const Authorization_guard_1 = require("../../Roles/Authorization.guard");
const Roles_types_1 = require("../../Roles/Roles.types");
const ManualJournalResponse_dto_1 = require("../../ManualJournals/dtos/ManualJournalResponse.dto");
const RecurringJournals_application_1 = require("./RecurringJournals.application");
const RecurringJournal_dto_1 = require("./dtos/RecurringJournal.dto");
const GetRecurringJournalsQuery_dto_1 = require("./dtos/GetRecurringJournalsQuery.dto");
const GetRecurringJournalJournalsQuery_dto_1 = require("./dtos/GetRecurringJournalJournalsQuery.dto");
const RecurringJournalResponse_dto_1 = require("./dtos/RecurringJournalResponse.dto");
const RecurringJournal_types_1 = require("./RecurringJournal.types");
const RecurringJournalsFeatureGuard_1 = require("./RecurringJournalsFeatureGuard");
let RecurringJournalsController = class RecurringJournalsController {
    constructor(recurringJournalsApplication) {
        this.recurringJournalsApplication = recurringJournalsApplication;
    }
    createRecurringJournal(recurringJournalDTO) {
        return this.recurringJournalsApplication.createRecurringJournal(recurringJournalDTO);
    }
    getRecurringJournals(filterDTO) {
        return this.recurringJournalsApplication.getRecurringJournals(filterDTO);
    }
    getRecurringJournal(id) {
        return this.recurringJournalsApplication.getRecurringJournal(id);
    }
    editRecurringJournal(id, recurringJournalDTO) {
        return this.recurringJournalsApplication.editRecurringJournal(id, recurringJournalDTO);
    }
    deleteRecurringJournal(id) {
        return this.recurringJournalsApplication.deleteRecurringJournal(id);
    }
    pauseRecurringJournal(id) {
        return this.recurringJournalsApplication.pauseRecurringJournal(id);
    }
    resumeRecurringJournal(id) {
        return this.recurringJournalsApplication.resumeRecurringJournal(id);
    }
    generateRecurringJournal(id) {
        return this.recurringJournalsApplication.generateNow(id);
    }
    getRecurringJournalJournals(id, query) {
        return this.recurringJournalsApplication.getRecurringJournalJournals(id, query);
    }
};
exports.RecurringJournalsController = RecurringJournalsController;
__decorate([
    (0, common_1.Post)(),
    (0, RequirePermission_decorator_1.RequirePermission)(RecurringJournal_types_1.RecurringJournalAction.Create, Roles_types_1.AbilitySubject.RecurringJournal),
    (0, swagger_1.ApiOperation)({ summary: 'Creates a new recurring journal profile.' }),
    (0, swagger_1.ApiBody)({ type: RecurringJournal_dto_1.CreateRecurringJournalDto }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'The recurring journal has been created.',
        type: RecurringJournalResponse_dto_1.RecurringJournalResponseDto,
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [RecurringJournal_dto_1.CreateRecurringJournalDto]),
    __metadata("design:returntype", void 0)
], RecurringJournalsController.prototype, "createRecurringJournal", null);
__decorate([
    (0, common_1.Get)(),
    (0, RequirePermission_decorator_1.RequirePermission)(RecurringJournal_types_1.RecurringJournalAction.View, Roles_types_1.AbilitySubject.RecurringJournal),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves recurring journal profiles.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The recurring journals have been retrieved.',
        schema: {
            allOf: [
                { $ref: (0, swagger_1.getSchemaPath)(PaginatedResults_dto_1.PaginatedResponseDto) },
                {
                    properties: {
                        data: {
                            type: 'array',
                            items: { $ref: (0, swagger_1.getSchemaPath)(RecurringJournalResponse_dto_1.RecurringJournalResponseDto) },
                        },
                    },
                },
            ],
        },
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [GetRecurringJournalsQuery_dto_1.GetRecurringJournalsQueryDto]),
    __metadata("design:returntype", void 0)
], RecurringJournalsController.prototype, "getRecurringJournals", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(RecurringJournal_types_1.RecurringJournalAction.View, Roles_types_1.AbilitySubject.RecurringJournal),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the given recurring journal.' }),
    (0, swagger_1.ApiParam)({ name: 'id', required: true, type: Number }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The recurring journal has been retrieved.',
        type: RecurringJournalResponse_dto_1.RecurringJournalResponseDto,
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], RecurringJournalsController.prototype, "getRecurringJournal", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(RecurringJournal_types_1.RecurringJournalAction.Edit, Roles_types_1.AbilitySubject.RecurringJournal),
    (0, swagger_1.ApiOperation)({ summary: 'Edits the given recurring journal.' }),
    (0, swagger_1.ApiParam)({ name: 'id', required: true, type: Number }),
    (0, swagger_1.ApiBody)({ type: RecurringJournal_dto_1.EditRecurringJournalDto }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The recurring journal has been updated.',
        type: RecurringJournalResponse_dto_1.RecurringJournalResponseDto,
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, RecurringJournal_dto_1.EditRecurringJournalDto]),
    __metadata("design:returntype", void 0)
], RecurringJournalsController.prototype, "editRecurringJournal", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(RecurringJournal_types_1.RecurringJournalAction.Delete, Roles_types_1.AbilitySubject.RecurringJournal),
    (0, swagger_1.ApiOperation)({ summary: 'Deletes the given recurring journal.' }),
    (0, swagger_1.ApiParam)({ name: 'id', required: true, type: Number }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The recurring journal has been deleted.',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], RecurringJournalsController.prototype, "deleteRecurringJournal", null);
__decorate([
    (0, common_1.Post)(':id/pause'),
    (0, RequirePermission_decorator_1.RequirePermission)(RecurringJournal_types_1.RecurringJournalAction.Edit, Roles_types_1.AbilitySubject.RecurringJournal),
    (0, swagger_1.ApiOperation)({ summary: 'Pauses the given recurring journal.' }),
    (0, swagger_1.ApiParam)({ name: 'id', required: true, type: Number }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The recurring journal has been paused.',
        type: RecurringJournalResponse_dto_1.RecurringJournalResponseDto,
    }),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], RecurringJournalsController.prototype, "pauseRecurringJournal", null);
__decorate([
    (0, common_1.Post)(':id/resume'),
    (0, RequirePermission_decorator_1.RequirePermission)(RecurringJournal_types_1.RecurringJournalAction.Edit, Roles_types_1.AbilitySubject.RecurringJournal),
    (0, swagger_1.ApiOperation)({ summary: 'Resumes the given recurring journal.' }),
    (0, swagger_1.ApiParam)({ name: 'id', required: true, type: Number }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The recurring journal has been resumed.',
        type: RecurringJournalResponse_dto_1.RecurringJournalResponseDto,
    }),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], RecurringJournalsController.prototype, "resumeRecurringJournal", null);
__decorate([
    (0, common_1.Post)(':id/generate'),
    (0, RequirePermission_decorator_1.RequirePermission)(RecurringJournal_types_1.RecurringJournalAction.Edit, Roles_types_1.AbilitySubject.RecurringJournal),
    (0, swagger_1.ApiOperation)({
        summary: 'Generates a journal immediately without rescheduling.',
    }),
    (0, swagger_1.ApiParam)({ name: 'id', required: true, type: Number }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The journal has been generated.',
        type: ManualJournalResponse_dto_1.ManualJournalResponseDto,
    }),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], RecurringJournalsController.prototype, "generateRecurringJournal", null);
__decorate([
    (0, common_1.Get)(':id/journals'),
    (0, RequirePermission_decorator_1.RequirePermission)(RecurringJournal_types_1.RecurringJournalAction.View, Roles_types_1.AbilitySubject.RecurringJournal),
    (0, swagger_1.ApiOperation)({
        summary: 'Retrieves the journals generated by the recurring profile.',
    }),
    (0, swagger_1.ApiParam)({ name: 'id', required: true, type: Number }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The generated journals have been retrieved.',
        schema: {
            allOf: [
                { $ref: (0, swagger_1.getSchemaPath)(PaginatedResults_dto_1.PaginatedResponseDto) },
                {
                    properties: {
                        data: {
                            type: 'array',
                            items: { $ref: (0, swagger_1.getSchemaPath)(ManualJournalResponse_dto_1.ManualJournalResponseDto) },
                        },
                    },
                },
            ],
        },
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, GetRecurringJournalJournalsQuery_dto_1.GetRecurringJournalJournalsQueryDto]),
    __metadata("design:returntype", void 0)
], RecurringJournalsController.prototype, "getRecurringJournalJournals", null);
exports.RecurringJournalsController = RecurringJournalsController = __decorate([
    (0, common_1.Controller)('recurring-journals'),
    (0, swagger_1.ApiTags)('Recurring Journals'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, swagger_1.ApiExtraModels)(RecurringJournalResponse_dto_1.RecurringJournalResponseDto),
    (0, swagger_1.ApiExtraModels)(ManualJournalResponse_dto_1.ManualJournalResponseDto),
    (0, swagger_1.ApiExtraModels)(PaginatedResults_dto_1.PaginatedResponseDto),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard, RecurringJournalsFeatureGuard_1.RecurringJournalsFeatureGuard),
    __metadata("design:paramtypes", [RecurringJournals_application_1.RecurringJournalsApplication])
], RecurringJournalsController);
//# sourceMappingURL=RecurringJournals.controller.js.map