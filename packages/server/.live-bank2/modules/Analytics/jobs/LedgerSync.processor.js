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
Object.defineProperty(exports, "__esModule", { value: true });
exports.LedgerSyncProcessor = void 0;
const bullmq_1 = require("@nestjs/bullmq");
const common_1 = require("@nestjs/common");
const Analytics_constants_1 = require("../Analytics.constants");
const LedgerAnalyticsSync_service_1 = require("../services/LedgerAnalyticsSync.service");
const TenantConnectionFactory_1 = require("../services/TenantConnectionFactory");
const LedgerAnalyticsDirtySet_service_1 = require("../services/LedgerAnalyticsDirtySet.service");
let LedgerSyncProcessor = class LedgerSyncProcessor extends bullmq_1.WorkerHost {
    constructor(syncService, tenantConnectionFactory, dirtySet) {
        super();
        this.syncService = syncService;
        this.tenantConnectionFactory = tenantConnectionFactory;
        this.dirtySet = dirtySet;
        this.logger = new common_1.Logger('LedgerAnalytics');
    }
    async process(job) {
        const { organizationId, deltas, accountIds } = job.data;
        try {
            if (accountIds.length > 0) {
                const tenantKnex = this.tenantConnectionFactory.getTenantKnex(organizationId);
                try {
                    await this.syncService.syncAccountsDim(organizationId, tenantKnex, accountIds);
                }
                catch (error) {
                    this.logger.warn(`Failed to sync accounts dim of org ${organizationId}: ${error.message}`);
                }
            }
            await this.syncService.insertLedgerDeltas(organizationId, deltas);
            await this.dirtySet.unmark(organizationId);
        }
        catch (error) {
            this.logger.warn(`Failed to sync ledger deltas of org ${organizationId}: ${error.message}`);
            await this.dirtySet.mark(organizationId);
            throw error;
        }
    }
};
exports.LedgerSyncProcessor = LedgerSyncProcessor;
exports.LedgerSyncProcessor = LedgerSyncProcessor = __decorate([
    (0, bullmq_1.Processor)({ name: Analytics_constants_1.LedgerAnalyticsSyncQueue }),
    __metadata("design:paramtypes", [LedgerAnalyticsSync_service_1.LedgerAnalyticsSyncService,
        TenantConnectionFactory_1.TenantConnectionFactory,
        LedgerAnalyticsDirtySet_service_1.LedgerAnalyticsDirtySet])
], LedgerSyncProcessor);
//# sourceMappingURL=LedgerSync.processor.js.map