"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuditLogsModule = void 0;
const common_1 = require("@nestjs/common");
const AuditLogs_controller_1 = require("./AuditLogs.controller");
const AuditLog_service_1 = require("./AuditLog.service");
const GetAuditLogs_service_1 = require("./queries/GetAuditLogs.service");
const GetAuditLogFilterOptions_service_1 = require("./queries/GetAuditLogFilterOptions.service");
const FinancialAuditLog_subscriber_1 = require("./subscribers/FinancialAuditLog.subscriber");
const Authorization_guard_1 = require("../../Roles/Authorization.guard");
const Permission_guard_1 = require("../../Roles/Permission.guard");
const Tenancy_module_1 = require("../../Tenancy/TenancyModels/Tenancy.module");
const AuditLog_model_1 = require("./models/AuditLog.model");
const models = [(0, Tenancy_module_1.RegisterTenancyModel)(AuditLog_model_1.AuditLog)];
let AuditLogsModule = class AuditLogsModule {
};
exports.AuditLogsModule = AuditLogsModule;
exports.AuditLogsModule = AuditLogsModule = __decorate([
    (0, common_1.Module)({
        imports: [...models],
        controllers: [AuditLogs_controller_1.AuditLogsController],
        providers: [
            AuditLog_service_1.AuditLogService,
            GetAuditLogs_service_1.GetAuditLogsService,
            GetAuditLogFilterOptions_service_1.GetAuditLogFilterOptionsService,
            FinancialAuditLog_subscriber_1.FinancialAuditLogSubscriber,
            Authorization_guard_1.AuthorizationGuard,
            Permission_guard_1.PermissionGuard,
        ],
        exports: [AuditLog_service_1.AuditLogService, ...models],
    })
], AuditLogsModule);
//# sourceMappingURL=AuditLogs.module.js.map