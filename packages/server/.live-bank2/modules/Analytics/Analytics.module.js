"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalyticsModule = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const Analytics_constants_1 = require("./Analytics.constants");
const AnalyticsCore_module_1 = require("./AnalyticsCore.module");
const LedgerClickHouseSink_service_1 = require("./services/LedgerClickHouseSink.service");
const LedgerAnalyticsDirtySet_service_1 = require("./services/LedgerAnalyticsDirtySet.service");
const LedgerAnalyticsBootstrap_service_1 = require("./services/LedgerAnalyticsBootstrap.service");
const LedgerSync_processor_1 = require("./jobs/LedgerSync.processor");
const LedgerReconcile_processor_1 = require("./jobs/LedgerReconcile.processor");
let AnalyticsModule = class AnalyticsModule {
};
exports.AnalyticsModule = AnalyticsModule;
exports.AnalyticsModule = AnalyticsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            AnalyticsCore_module_1.AnalyticsCoreModule,
            bullmq_1.BullModule.registerQueue({ name: Analytics_constants_1.LedgerAnalyticsSyncQueue }, { name: Analytics_constants_1.LedgerAnalyticsReconcileQueue }),
        ],
        providers: [
            LedgerClickHouseSink_service_1.LedgerClickHouseSink,
            LedgerAnalyticsDirtySet_service_1.LedgerAnalyticsDirtySet,
            LedgerAnalyticsBootstrap_service_1.LedgerAnalyticsBootstrap,
            LedgerSync_processor_1.LedgerSyncProcessor,
            LedgerReconcile_processor_1.LedgerReconcileProcessor,
        ],
        exports: [LedgerClickHouseSink_service_1.LedgerClickHouseSink],
    })
], AnalyticsModule);
//# sourceMappingURL=Analytics.module.js.map