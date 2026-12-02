"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClickHouseClientModule = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@clickhouse/client");
const config_1 = require("@nestjs/config");
const Analytics_constants_1 = require("./Analytics.constants");
const providers = [
    {
        provide: Analytics_constants_1.CLICKHOUSE_CLIENT,
        inject: [config_1.ConfigService],
        useFactory: (configService) => {
            const config = configService.get('clickhouse');
            return (0, client_1.createClient)({
                url: `http://${config.host}:${config.port}`,
                username: config.user,
                password: config.password,
                request_timeout: 10_000,
                clickhouse_settings: {
                    mutations_sync: '2',
                },
            });
        },
    },
];
let ClickHouseClientModule = class ClickHouseClientModule {
};
exports.ClickHouseClientModule = ClickHouseClientModule;
exports.ClickHouseClientModule = ClickHouseClientModule = __decorate([
    (0, common_1.Module)({
        providers: [...providers],
        exports: [...providers],
    })
], ClickHouseClientModule);
//# sourceMappingURL=ClickHouseClient.module.js.map