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
exports.BaseCommand = void 0;
const nest_commander_1 = require("nest-commander");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const knex_1 = require("knex");
const objection_1 = require("objection");
const database_constants_1 = require("../../../common/constants/database.constants");
let BaseCommand = class BaseCommand extends nest_commander_1.CommandRunner {
    constructor(configService) {
        super();
        this.configService = configService;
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
            migrations: {
                directory: this.configService.get('systemDatabase.migrationDir'),
                loadExtensions: ['.js'],
            },
            seeds: {
                directory: this.configService.get('systemDatabase.seedsDir'),
            },
            pool: { min: 0, max: 7 },
            ...(0, objection_1.knexSnakeCaseMappers)({ upperCase: true }),
        });
    }
    initTenantKnex(organizationId = '') {
        return (0, knex_1.default)({
            client: this.configService.get('tenantDatabase.client'),
            connection: {
                host: this.configService.get('tenantDatabase.host'),
                port: this.configService.get('tenantDatabase.port'),
                user: this.configService.get('tenantDatabase.user'),
                password: this.configService.get('tenantDatabase.password'),
                database: `${this.configService.get('tenantDatabase.dbNamePrefix')}${organizationId}`,
                charset: this.configService.get('tenantDatabase.charset'),
                ssl: this.configService.get('tenantDatabase.ssl'),
                ...database_constants_1.DATE_ONLY_COLUMNS_OPTIONS,
            },
            migrations: {
                directory: this.configService.get('tenantDatabase.migrationsDir') ||
                    './src/database/migrations',
                loadExtensions: ['.js'],
            },
            seeds: {
                directory: this.configService.get('tenantDatabase.seedsDir') ||
                    './src/database/seeds/core',
            },
            pool: {
                min: 0,
                max: 5,
            },
            ...(0, objection_1.knexSnakeCaseMappers)({ upperCase: true }),
        });
    }
    getAllSystemTenants(knex) {
        return knex('tenants');
    }
    getAllInitializedTenants(knex) {
        return knex('tenants').whereNotNull('initializedAt');
    }
    exit(text) {
        if (text instanceof Error) {
            console.error(`Error: ${text.message}\n${text.stack}`);
        }
        else {
            console.error(`Error: ${text}`);
        }
        process.exit(1);
    }
    success(text) {
        console.log(text);
        process.exit(0);
    }
    log(text) {
        console.log(text);
    }
};
exports.BaseCommand = BaseCommand;
exports.BaseCommand = BaseCommand = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], BaseCommand);
//# sourceMappingURL=BaseCommand.js.map