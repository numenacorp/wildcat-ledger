"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalyticsCoreModule = void 0;
const common_1 = require("@nestjs/common");
const ClickHouseClient_module_1 = require("./ClickHouseClient.module");
const ClickHouseSchema_service_1 = require("./services/ClickHouseSchema.service");
const TenantConnectionFactory_1 = require("./services/TenantConnectionFactory");
const LedgerAnalyticsSync_service_1 = require("./services/LedgerAnalyticsSync.service");
let AnalyticsCoreModule = class AnalyticsCoreModule {
};
exports.AnalyticsCoreModule = AnalyticsCoreModule;
exports.AnalyticsCoreModule = AnalyticsCoreModule = __decorate([
    (0, common_1.Module)({
        imports: [ClickHouseClient_module_1.ClickHouseClientModule],
        providers: [
            ClickHouseSchema_service_1.ClickHouseSchemaService,
            TenantConnectionFactory_1.TenantConnectionFactory,
            LedgerAnalyticsSync_service_1.LedgerAnalyticsSyncService,
        ],
        exports: [
            ClickHouseSchema_service_1.ClickHouseSchemaService,
            TenantConnectionFactory_1.TenantConnectionFactory,
            LedgerAnalyticsSync_service_1.LedgerAnalyticsSyncService,
        ],
    })
], AnalyticsCoreModule);
//# sourceMappingURL=AnalyticsCore.module.js.map