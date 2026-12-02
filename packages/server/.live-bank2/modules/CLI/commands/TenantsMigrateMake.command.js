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
exports.TenantsMigrateMakeCommand = void 0;
const nest_commander_1 = require("nest-commander");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const BaseCommand_1 = require("./BaseCommand");
let TenantsMigrateMakeCommand = class TenantsMigrateMakeCommand extends BaseCommand_1.BaseCommand {
    constructor(configService) {
        super(configService);
    }
    async run(passedParams) {
        const [name] = passedParams;
        if (!name) {
            this.exit('Migration name is required');
            return;
        }
        try {
            const tenantKnex = this.initTenantKnex();
            const migrationName = await tenantKnex.migrate.make(name);
            this.success(`Created Migration: ${migrationName}`);
        }
        catch (error) {
            this.exit(error);
        }
    }
};
exports.TenantsMigrateMakeCommand = TenantsMigrateMakeCommand;
exports.TenantsMigrateMakeCommand = TenantsMigrateMakeCommand = __decorate([
    (0, common_1.Injectable)(),
    (0, nest_commander_1.Command)({
        name: 'tenants:migrate:make',
        description: 'Create a named migration file to the tenants database.',
        arguments: '<name>',
    }),
    __metadata("design:paramtypes", [config_1.ConfigService])
], TenantsMigrateMakeCommand);
//# sourceMappingURL=TenantsMigrateMake.command.js.map