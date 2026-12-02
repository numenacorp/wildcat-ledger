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
exports.AuditLogsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const ApiCommonHeaders_1 = require("../../../common/decorators/ApiCommonHeaders");
const Authorization_guard_1 = require("../../Roles/Authorization.guard");
const Permission_guard_1 = require("../../Roles/Permission.guard");
const RequirePermission_decorator_1 = require("../../Roles/RequirePermission.decorator");
const Roles_types_1 = require("../../Roles/Roles.types");
const GetAuditLogsQuery_dto_1 = require("./dtos/GetAuditLogsQuery.dto");
const GetAuditLogsResponse_dto_1 = require("./dtos/GetAuditLogsResponse.dto");
const GetAuditLogFilterOptionsResponse_dto_1 = require("./dtos/GetAuditLogFilterOptionsResponse.dto");
const GetAuditLogs_service_1 = require("./queries/GetAuditLogs.service");
const GetAuditLogFilterOptions_service_1 = require("./queries/GetAuditLogFilterOptions.service");
const AuditLogs_types_1 = require("./types/AuditLogs.types");
let AuditLogsController = class AuditLogsController {
    constructor(getAuditLogsService, getAuditLogFilterOptionsService) {
        this.getAuditLogsService = getAuditLogsService;
        this.getAuditLogFilterOptionsService = getAuditLogFilterOptionsService;
    }
    getAuditLogFilterOptions() {
        return this.getAuditLogFilterOptionsService.getFilterOptions();
    }
    getAuditLogs(query) {
        return this.getAuditLogsService.getAuditLogs(query);
    }
};
exports.AuditLogsController = AuditLogsController;
__decorate([
    (0, common_1.Get)('filter-options'),
    (0, RequirePermission_decorator_1.RequirePermission)(AuditLogs_types_1.AuditLogAction.View, Roles_types_1.AbilitySubject.AuditLog),
    (0, swagger_1.ApiOperation)({
        summary: 'Distinct subject and action values for audit log filters.',
    }),
    (0, swagger_1.ApiOkResponse)({ type: GetAuditLogFilterOptionsResponse_dto_1.GetAuditLogFilterOptionsResponseDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AuditLogsController.prototype, "getAuditLogFilterOptions", null);
__decorate([
    (0, common_1.Get)(),
    (0, RequirePermission_decorator_1.RequirePermission)(AuditLogs_types_1.AuditLogAction.View, Roles_types_1.AbilitySubject.AuditLog),
    (0, swagger_1.ApiOperation)({ summary: 'List financial audit log entries for the tenant.' }),
    (0, swagger_1.ApiOkResponse)({ type: GetAuditLogsResponse_dto_1.GetAuditLogsResponseDto }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [GetAuditLogsQuery_dto_1.GetAuditLogsQueryDto]),
    __metadata("design:returntype", void 0)
], AuditLogsController.prototype, "getAuditLogs", null);
exports.AuditLogsController = AuditLogsController = __decorate([
    (0, common_1.Controller)('audit-logs'),
    (0, swagger_1.ApiTags)('Audit logs'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [GetAuditLogs_service_1.GetAuditLogsService,
        GetAuditLogFilterOptions_service_1.GetAuditLogFilterOptionsService])
], AuditLogsController);
//# sourceMappingURL=AuditLogs.controller.js.map