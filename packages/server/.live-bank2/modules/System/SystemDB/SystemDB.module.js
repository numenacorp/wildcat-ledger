"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SystemDatabaseModule = void 0;
const knex_1 = require("knex");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const database_constants_1 = require("../../../common/constants/database.constants");
const SystemDB_constants_1 = require("./SystemDB.constants");
const objection_1 = require("objection");
const SystemDB_controller_1 = require("./SystemDB.controller");
const providers = [
    {
        provide: SystemDB_constants_1.SystemKnexConnectionConfigure,
        inject: [config_1.ConfigService],
        useFactory: (configService) => ({
            client: configService.get('systemDatabase.client'),
            connection: {
                host: configService.get('systemDatabase.host'),
                port: configService.get('systemDatabase.port'),
                user: configService.get('systemDatabase.user'),
                password: configService.get('systemDatabase.password'),
                database: configService.get('systemDatabase.databaseName'),
                charset: configService.get('systemDatabase.charset'),
                ssl: configService.get('systemDatabase.ssl'),
                ...database_constants_1.DATE_ONLY_COLUMNS_OPTIONS,
            },
            migrations: {
                directory: configService.get('systemDatabase.migrationDir'),
                loadExtensions: ['.js'],
            },
            seeds: {
                directory: configService.get('systemDatabase.seedsDir'),
            },
            pool: { min: 0, max: 7 },
            ...(0, objection_1.knexSnakeCaseMappers)({ upperCase: true }),
        }),
    },
    {
        provide: SystemDB_constants_1.SystemKnexConnection,
        inject: [SystemDB_constants_1.SystemKnexConnectionConfigure],
        useFactory: (knexConfig) => {
            return (0, knex_1.default)(knexConfig);
        },
    },
];
let SystemDatabaseModule = class SystemDatabaseModule {
};
exports.SystemDatabaseModule = SystemDatabaseModule;
exports.SystemDatabaseModule = SystemDatabaseModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        controllers: [SystemDB_controller_1.SystemDatabaseController],
        providers: [...providers],
        exports: [...providers],
    })
], SystemDatabaseModule);
//# sourceMappingURL=SystemDB.module.js.map