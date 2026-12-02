"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CLIModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const config_2 = require("../../common/config");
const env_1 = require("../../common/config/env");
const nest_commander_1 = require("nest-commander");
const SystemMigrateLatest_command_1 = require("./commands/SystemMigrateLatest.command");
const SystemMigrateRollback_command_1 = require("./commands/SystemMigrateRollback.command");
const SystemMigrateMake_command_1 = require("./commands/SystemMigrateMake.command");
const TenantsMigrateLatest_command_1 = require("./commands/TenantsMigrateLatest.command");
const TenantsMigrateRollback_command_1 = require("./commands/TenantsMigrateRollback.command");
const TenantsMigrateMake_command_1 = require("./commands/TenantsMigrateMake.command");
const TenantsList_command_1 = require("./commands/TenantsList.command");
const SystemSeedLatest_command_1 = require("./commands/SystemSeedLatest.command");
const TenantsSeedLatest_command_1 = require("./commands/TenantsSeedLatest.command");
const OpenApiExport_command_1 = require("./commands/OpenApiExport.command");
const AnalyticsBackfill_command_1 = require("./commands/AnalyticsBackfill.command");
const StripeSyncPlans_command_1 = require("./commands/StripeSyncPlans.command");
const AnalyticsCore_module_1 = require("../Analytics/AnalyticsCore.module");
let CLIModule = class CLIModule {
};
exports.CLIModule = CLIModule;
exports.CLIModule = CLIModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                envFilePath: env_1.ENV_FILE_PATHS,
                load: config_2.config,
                isGlobal: true,
            }),
            nest_commander_1.CommandRunnerModule,
            AnalyticsCore_module_1.AnalyticsCoreModule,
        ],
        providers: [
            SystemMigrateLatest_command_1.SystemMigrateLatestCommand,
            SystemMigrateRollback_command_1.SystemMigrateRollbackCommand,
            SystemMigrateMake_command_1.SystemMigrateMakeCommand,
            TenantsMigrateLatest_command_1.TenantsMigrateLatestCommand,
            TenantsMigrateRollback_command_1.TenantsMigrateRollbackCommand,
            TenantsMigrateMake_command_1.TenantsMigrateMakeCommand,
            TenantsList_command_1.TenantsListCommand,
            SystemSeedLatest_command_1.SystemSeedLatestCommand,
            TenantsSeedLatest_command_1.TenantsSeedLatestCommand,
            OpenApiExport_command_1.OpenApiExportCommand,
            AnalyticsBackfill_command_1.AnalyticsBackfillCommand,
            StripeSyncPlans_command_1.StripeSyncPlansCommand,
        ],
    })
], CLIModule);
//# sourceMappingURL=CLI.module.js.map