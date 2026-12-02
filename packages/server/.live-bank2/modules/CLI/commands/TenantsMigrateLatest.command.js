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
exports.TenantsMigrateLatestCommand = void 0;
const nest_commander_1 = require("nest-commander");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const promise_pool_1 = require("@supercharge/promise-pool");
const BaseCommand_1 = require("./BaseCommand");
let TenantsMigrateLatestCommand = class TenantsMigrateLatestCommand extends BaseCommand_1.BaseCommand {
    constructor(configService) {
        super(configService);
        this.MIGRATION_CONCURRENCY = 10;
    }
    parseTenantId(val) {
        return val;
    }
    async run(passedParams, options) {
        try {
            const sysKnex = this.initSystemKnex();
            const tenants = await this.getAllInitializedTenants(sysKnex);
            const tenantsOrgsIds = tenants.map((tenant) => tenant.organizationId);
            if (options.tenant_id &&
                tenantsOrgsIds.indexOf(options.tenant_id) === -1) {
                this.exit(`The given tenant id ${options.tenant_id} does not exist.`);
            }
            const failures = [];
            const migrateTenant = async (organizationId) => {
                const tenantDb = `${this.configService.get('tenantDatabase.dbNamePrefix')}${organizationId}`;
                const tenantKnex = this.initTenantKnex(organizationId);
                try {
                    const [batchNo, _log] = await tenantKnex.migrate.latest();
                    if (_log.length === 0) {
                        this.log('Already up to date');
                    }
                    this.log(`Tenant ${tenantDb} > Batch ${batchNo} run: ${_log.length} migrations`);
                    this.log('-------------------');
                }
                catch (error) {
                    if (error?.code === 'ER_BAD_DB_ERROR') {
                        this.log(`Tenant ${tenantDb} > skipped, the database does not exist`);
                        this.log('-------------------');
                    }
                    else {
                        failures.push({ organizationId, error });
                    }
                }
                finally {
                    await tenantKnex.destroy();
                }
            };
            if (!options.tenant_id) {
                await promise_pool_1.PromisePool.withConcurrency(this.MIGRATION_CONCURRENCY)
                    .for(tenants)
                    .process((tenant) => {
                    return migrateTenant(tenant.organizationId);
                });
            }
            else {
                await migrateTenant(options.tenant_id);
            }
            if (failures.length > 0) {
                failures.forEach(({ organizationId, error }) => {
                    console.error(`Tenant ${organizationId} > migration failed:`, error);
                });
                this.exit(`${failures.length} tenant(s) failed to migrate.`);
            }
            this.success('All tenants are migrated.');
        }
        catch (error) {
            this.exit(error);
        }
    }
};
exports.TenantsMigrateLatestCommand = TenantsMigrateLatestCommand;
__decorate([
    (0, nest_commander_1.Option)({
        flags: '-t, --tenant_id [tenant_id]',
        description: 'Which organization id do you migrate.',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", String)
], TenantsMigrateLatestCommand.prototype, "parseTenantId", null);
exports.TenantsMigrateLatestCommand = TenantsMigrateLatestCommand = __decorate([
    (0, common_1.Injectable)(),
    (0, nest_commander_1.Command)({
        name: 'tenants:migrate:latest',
        description: 'Migrate all tenants or the given tenant id.',
    }),
    __metadata("design:paramtypes", [config_1.ConfigService])
], TenantsMigrateLatestCommand);
//# sourceMappingURL=TenantsMigrateLatest.command.js.map