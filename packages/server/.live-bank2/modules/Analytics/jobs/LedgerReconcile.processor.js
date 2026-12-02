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
exports.LedgerReconcileProcessor = void 0;
const bullmq_1 = require("@nestjs/bullmq");
const common_1 = require("@nestjs/common");
const knex_1 = require("knex");
const config_1 = require("@nestjs/config");
const Analytics_constants_1 = require("../Analytics.constants");
const LedgerAnalyticsSync_service_1 = require("../services/LedgerAnalyticsSync.service");
const LedgerAnalyticsDirtySet_service_1 = require("../services/LedgerAnalyticsDirtySet.service");
const database_constants_1 = require("../../../common/constants/database.constants");
let LedgerReconcileProcessor = class LedgerReconcileProcessor extends bullmq_1.WorkerHost {
    constructor(syncService, configService, dirtySet) {
        super();
        this.syncService = syncService;
        this.configService = configService;
        this.dirtySet = dirtySet;
        this.logger = new common_1.Logger('LedgerAnalytics');
    }
    async process(job) {
        const { organizationId, all } = job.data;
        if (all) {
            await this.reconcileAllTenants();
            return;
        }
        if (organizationId) {
            await this.reconcileOrganization(organizationId);
            return;
        }
        await this.reconcileDirtyOrganizations();
    }
    async reconcileDirtyOrganizations() {
        const dirtyOrganizations = await this.dirtySet.list();
        if (dirtyOrganizations.length === 0)
            return;
        this.logger.log(`Reconciling ${dirtyOrganizations.length} dirty organizations.`);
        for (const organizationId of dirtyOrganizations) {
            await this.reconcileOrganization(organizationId);
            await this.dirtySet.unmark(organizationId);
        }
    }
    async reconcileAllTenants() {
        const systemKnex = this.initSystemKnex();
        try {
            const tenants = await systemKnex('tenants')
                .whereNotNull('initializedAt')
                .select('organizationId as organizationId');
            for (const tenant of tenants) {
                await this.reconcileOrganization(tenant.organizationId);
            }
        }
        finally {
            await systemKnex.destroy();
        }
    }
    async reconcileOrganization(organizationId) {
        try {
            await this.syncService.rebuildOrganization(organizationId);
        }
        catch (error) {
            this.logger.warn(`Failed to reconcile org ${organizationId}: ${error.message}`);
        }
    }
    initSystemKnex() {
        return (0, knex_1.default)({
            client: this.configService.get('systemDatabase.client'),
            connection: {
                host: this.configService.get('systemDatabase.host'),
                port: this.configService.get('systemDatabase.port'),
                user: this.configService.get('systemDatabase.user'),
                password: this.configService.get('systemDatabase.password'),
                database: this.configService.get('systemDatabase.databaseName'),
                charset: this.configService.get('systemDatabase.charset'),
                ssl: this.configService.get('systemDatabase.ssl'),
                ...database_constants_1.DATE_ONLY_COLUMNS_OPTIONS,
            },
            pool: { min: 0, max: 2 },
        });
    }
};
exports.LedgerReconcileProcessor = LedgerReconcileProcessor;
exports.LedgerReconcileProcessor = LedgerReconcileProcessor = __decorate([
    (0, bullmq_1.Processor)({ name: Analytics_constants_1.LedgerAnalyticsReconcileQueue }),
    __metadata("design:paramtypes", [LedgerAnalyticsSync_service_1.LedgerAnalyticsSyncService,
        config_1.ConfigService,
        LedgerAnalyticsDirtySet_service_1.LedgerAnalyticsDirtySet])
], LedgerReconcileProcessor);
//# sourceMappingURL=LedgerReconcile.processor.js.map