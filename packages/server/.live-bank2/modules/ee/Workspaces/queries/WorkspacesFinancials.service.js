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
exports.WorkspacesFinancialsService = void 0;
const common_1 = require("@nestjs/common");
const LedgerAnalyticsSync_service_1 = require("../../../Analytics/services/LedgerAnalyticsSync.service");
const ClickHouseSchema_service_1 = require("../../../Analytics/services/ClickHouseSchema.service");
const LedgerAnalyticsAggregation_1 = require("../../../Analytics/services/LedgerAnalyticsAggregation");
const FALLBACK_QUERY_TIMEOUT = 3000;
let WorkspacesFinancialsService = class WorkspacesFinancialsService {
    constructor(ledgerAnalyticsSync, schemaService) {
        this.ledgerAnalyticsSync = ledgerAnalyticsSync;
        this.schemaService = schemaService;
        this.logger = new common_1.Logger('WorkspacesFinancials');
    }
    async getTotals(organizationIds) {
        const totals = new Map();
        if (organizationIds.length === 0)
            return totals;
        const remainingIds = [...organizationIds];
        if (this.schemaService.isEnabled()) {
            try {
                const clickhouseTotals = await this.ledgerAnalyticsSync.getFinancialTotals(organizationIds);
                clickhouseTotals.forEach((totalsOfOrg, organizationId) => {
                    totals.set(organizationId, totalsOfOrg);
                });
                organizationIds.forEach((organizationId) => {
                    if (clickhouseTotals.has(organizationId)) {
                        const index = remainingIds.indexOf(organizationId);
                        if (index !== -1)
                            remainingIds.splice(index, 1);
                    }
                });
            }
            catch (error) {
                this.logger.warn(`Failed to compute the workspaces financial totals from ClickHouse: ${error.message}`);
            }
        }
        await Promise.all(remainingIds.map(async (organizationId) => {
            try {
                const rows = await Promise.race([
                    this.ledgerAnalyticsSync.fetchTenantBalanceRows(organizationId),
                    new Promise((_, reject) => {
                        const timer = setTimeout(() => reject(new Error('Timeout')), FALLBACK_QUERY_TIMEOUT);
                        timer.unref?.();
                    }),
                ]);
                const orgTotals = (0, LedgerAnalyticsAggregation_1.aggregateFinancialTotals)(rows).get(organizationId) ?? {
                    totalAssets: 0,
                    totalLiabilities: 0,
                };
                totals.set(organizationId, orgTotals);
            }
            catch (error) {
                this.logger.warn(`Failed to compute the financial totals of org ${organizationId}: ${error.message}`);
            }
        }));
        return totals;
    }
};
exports.WorkspacesFinancialsService = WorkspacesFinancialsService;
exports.WorkspacesFinancialsService = WorkspacesFinancialsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [LedgerAnalyticsSync_service_1.LedgerAnalyticsSyncService,
        ClickHouseSchema_service_1.ClickHouseSchemaService])
], WorkspacesFinancialsService);
//# sourceMappingURL=WorkspacesFinancials.service.js.map