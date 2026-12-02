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
exports.SystemMigrateRollbackCommand = void 0;
const nest_commander_1 = require("nest-commander");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const BaseCommand_1 = require("./BaseCommand");
let SystemMigrateRollbackCommand = class SystemMigrateRollbackCommand extends BaseCommand_1.BaseCommand {
    constructor(configService) {
        super(configService);
    }
    async run() {
        try {
            const sysKnex = this.initSystemKnex();
            const [batchNo, _log] = await sysKnex.migrate.rollback();
            if (_log.length === 0) {
                this.success('Already at the base migration');
            }
            this.success(`Batch ${batchNo} rolled back: ${_log.length} migrations`);
        }
        catch (error) {
            this.exit(error);
        }
    }
};
exports.SystemMigrateRollbackCommand = SystemMigrateRollbackCommand;
exports.SystemMigrateRollbackCommand = SystemMigrateRollbackCommand = __decorate([
    (0, common_1.Injectable)(),
    (0, nest_commander_1.Command)({
        name: 'system:migrate:rollback',
        description: 'Rollback the last batch of system migrations.',
    }),
    __metadata("design:paramtypes", [config_1.ConfigService])
], SystemMigrateRollbackCommand);
//# sourceMappingURL=SystemMigrateRollback.command.js.map