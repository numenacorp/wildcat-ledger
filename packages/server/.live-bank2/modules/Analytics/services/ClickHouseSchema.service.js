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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClickHouseSchemaService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const Analytics_constants_1 = require("../Analytics.constants");
let ClickHouseSchemaService = class ClickHouseSchemaService {
    constructor(clickhouseClient, configService) {
        this.clickhouseClient = clickhouseClient;
        this.configService = configService;
    }
    isEnabled() {
        return this.configService.get('clickhouse.enabled') === true;
    }
    table(table) {
        return `${this.configService.get('clickhouse.database')}.${table}`;
    }
    async ensureDatabase() {
        const database = this.configService.get('clickhouse.database');
        await this.clickhouseClient.command({
            query: `CREATE DATABASE IF NOT EXISTS ${database}`,
        });
    }
    async ensureTables() {
        await this.clickhouseClient.command({
            query: `
        CREATE TABLE IF NOT EXISTS ${this.table(Analytics_constants_1.LEDGER_DELTA_TABLE)} (
          organization_id String,
          account_id UInt64,
          credit Float64,
          debit Float64
        )
        ENGINE = MergeTree
        ORDER BY (organization_id, account_id)
      `,
        });
        await this.clickhouseClient.command({
            query: `
        CREATE TABLE IF NOT EXISTS ${this.table(Analytics_constants_1.ACCOUNTS_DIM_TABLE)} (
          organization_id String,
          account_id UInt64,
          account_type String,
          account_normal String,
          active UInt8,
          version UInt64
        )
        ENGINE = ReplacingMergeTree(version)
        ORDER BY (organization_id, account_id)
      `,
        });
    }
};
exports.ClickHouseSchemaService = ClickHouseSchemaService;
exports.ClickHouseSchemaService = ClickHouseSchemaService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Analytics_constants_1.CLICKHOUSE_CLIENT)),
    __metadata("design:paramtypes", [Function, config_1.ConfigService])
], ClickHouseSchemaService);
//# sourceMappingURL=ClickHouseSchema.service.js.map