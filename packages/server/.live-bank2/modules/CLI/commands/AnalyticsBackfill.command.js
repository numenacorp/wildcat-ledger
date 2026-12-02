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
exports.AnalyticsBackfillCommand = void 0;
const nest_commander_1 = require("nest-commander");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const BaseCommand_1 = require("./BaseCommand");
const LedgerAnalyticsSync_service_1 = require("../../Analytics/services/LedgerAnalyticsSync.service");
const ClickHouseSchema_service_1 = require("../../Analytics/services/ClickHouseSchema.service");
let AnalyticsBackfillCommand = class AnalyticsBackfillCommand extends BaseCommand_1.BaseCommand {
    constructor(configService, ledgerAnalyticsSync, clickHouseSchema) {
        super(configService);
        this.ledgerAnalyticsSync = ledgerAnalyticsSync;
        this.clickHouseSchema = clickHouseSchema;
    }
    parseOrganization(val) {
        return val;
    }
    async run(_passedParams, options) {
        try {
            if (!this.clickHouseSchema.isEnabled()) {
                this.exit('ClickHouse is not enabled. Set CLICKHOUSE_ENABLED=true.');
            }
            await this.clickHouseSchema.ensureDatabase();
            await this.clickHouseSchema.ensureTables();
            if (options.organization) {
                this.log(`Rebuilding the organization ${options.organization}...`);
                await this.ledgerAnalyticsSync.rebuildOrganization(options.organization);
                this.success(`Organization ${options.organization} has been backfilled successfully.`);
            }
            const sysKnex = this.initSystemKnex();
            const tenants = await this.getAllInitializedTenants(sysKnex);
            await sysKnex.destroy();
            this.log(`Backfilling ${tenants.length} organizations...`);
            let failures = 0;
            for (const tenant of tenants) {
                this.log(`Rebuilding the organization ${tenant.organizationId}...`);
                try {
                    await this.ledgerAnalyticsSync.rebuildOrganization(tenant.organizationId);
                }
                catch (error) {
                    failures += 1;
                    this.log(`Failed to rebuild the organization ${tenant.organizationId}: ${error.message}`);
                }
            }
            if (failures > 0) {
                this.exit(`${failures} of ${tenants.length} organizations have failed to backfill.`);
            }
            this.success(`${tenants.length} organizations have been backfilled successfully.`);
        }
        catch (error) {
            this.exit(error);
        }
    }
};
exports.AnalyticsBackfillCommand = AnalyticsBackfillCommand;
__decorate([
    (0, nest_commander_1.Option)({
        flags: '-o, --organization <organizationId>',
        description: 'Rebuild the data of a specific organization only.',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", String)
], AnalyticsBackfillCommand.prototype, "parseOrganization", null);
exports.AnalyticsBackfillCommand = AnalyticsBackfillCommand = __decorate([
    (0, common_1.Injectable)(),
    (0, nest_commander_1.Command)({
        name: 'analytics:backfill',
        description: 'Backfill the ClickHouse analytics store with the ledger data of all the initialized tenant databases (or a specific organization with --organization).',
    }),
    __metadata("design:paramtypes", [config_1.ConfigService,
        LedgerAnalyticsSync_service_1.LedgerAnalyticsSyncService,
        ClickHouseSchema_service_1.ClickHouseSchemaService])
], AnalyticsBackfillCommand);
//# sourceMappingURL=AnalyticsBackfill.command.js.map