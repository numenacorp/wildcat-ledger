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
exports.LedgerAnalyticsBootstrap = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const bullmq_2 = require("bullmq");
const Analytics_constants_1 = require("../Analytics.constants");
const ClickHouseSchema_service_1 = require("./ClickHouseSchema.service");
const RECONCILE_INTERVAL = 10 * 60 * 1000;
const FULL_RECONCILE_CRON = '0 3 * * *';
let LedgerAnalyticsBootstrap = class LedgerAnalyticsBootstrap {
    constructor(reconcileQueue, schemaService) {
        this.reconcileQueue = reconcileQueue;
        this.schemaService = schemaService;
        this.logger = new common_1.Logger('LedgerAnalytics');
    }
    async onApplicationBootstrap() {
        if (!this.schemaService.isEnabled())
            return;
        try {
            await this.schemaService.ensureDatabase();
            await this.schemaService.ensureTables();
        }
        catch (error) {
            this.logger.warn(`Failed to ensure the ClickHouse schema: ${error.message}`);
        }
        await this.reconcileQueue.add('reconcile-dirty', {}, {
            repeat: { every: RECONCILE_INTERVAL },
            removeOnComplete: true,
        });
        await this.reconcileQueue.add('reconcile-all', { all: true }, {
            repeat: { pattern: FULL_RECONCILE_CRON },
            removeOnComplete: true,
        });
    }
};
exports.LedgerAnalyticsBootstrap = LedgerAnalyticsBootstrap;
exports.LedgerAnalyticsBootstrap = LedgerAnalyticsBootstrap = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, bullmq_1.InjectQueue)(Analytics_constants_1.LedgerAnalyticsReconcileQueue)),
    __metadata("design:paramtypes", [bullmq_2.Queue,
        ClickHouseSchema_service_1.ClickHouseSchemaService])
], LedgerAnalyticsBootstrap);
//# sourceMappingURL=LedgerAnalyticsBootstrap.service.js.map