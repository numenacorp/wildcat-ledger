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
exports.TenantsListCommand = void 0;
const nest_commander_1 = require("nest-commander");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const BaseCommand_1 = require("./BaseCommand");
let TenantsListCommand = class TenantsListCommand extends BaseCommand_1.BaseCommand {
    constructor(configService) {
        super(configService);
    }
    parseAll(_val) {
        return true;
    }
    async run(passedParams, options) {
        try {
            const sysKnex = this.initSystemKnex();
            const tenants = options.all
                ? await this.getAllSystemTenants(sysKnex)
                : await this.getAllInitializedTenants(sysKnex);
            tenants.forEach((tenant) => {
                const dbName = `${this.configService.get('tenantDatabase.dbNamePrefix')}${tenant.organizationId}`;
                console.log(`ID: ${tenant.id} | Organization ID: ${tenant.organizationId} | DB Name: ${dbName}`);
            });
            this.success('---');
        }
        catch (error) {
            this.exit(error);
        }
    }
};
exports.TenantsListCommand = TenantsListCommand;
__decorate([
    (0, nest_commander_1.Option)({
        flags: '-a, --all',
        description: 'All tenants even if not initialized.',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Boolean)
], TenantsListCommand.prototype, "parseAll", null);
exports.TenantsListCommand = TenantsListCommand = __decorate([
    (0, common_1.Injectable)(),
    (0, nest_commander_1.Command)({
        name: 'tenants:list',
        description: 'Retrieve a list of all system tenants databases.',
    }),
    __metadata("design:paramtypes", [config_1.ConfigService])
], TenantsListCommand);
//# sourceMappingURL=TenantsList.command.js.map