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
exports.LedgerAnalyticsSyncService = void 0;
const common_1 = require("@nestjs/common");
const Analytics_constants_1 = require("../Analytics.constants");
const ClickHouseSchema_service_1 = require("./ClickHouseSchema.service");
const TenantConnectionFactory_1 = require("./TenantConnectionFactory");
const LedgerAnalyticsAggregation_1 = require("./LedgerAnalyticsAggregation");
const AccountingBasis_1 = require("../../../common/types/AccountingBasis");
const PAGE_SIZE = 5000;
let LedgerAnalyticsSyncService = class LedgerAnalyticsSyncService {
    constructor(clickhouseClient, schemaService, tenantConnectionFactory) {
        this.clickhouseClient = clickhouseClient;
        this.schemaService = schemaService;
        this.tenantConnectionFactory = tenantConnectionFactory;
    }
    async getFinancialTotals(organizationIds) {
        if (organizationIds.length === 0) {
            return new Map();
        }
        const rows = await this.clickhouseClient.query({
            query: `
        SELECT
          d.organization_id AS organizationId,
          d.account_id AS accountId,
          a.account_type AS accountType,
          a.account_normal AS accountNormal,
          a.active AS active,
          sum(d.credit) AS credit,
          sum(d.debit) AS debit
        FROM ${this.schemaService.table(Analytics_constants_1.LEDGER_DELTA_TABLE)} AS d
        INNER JOIN (
          SELECT organization_id, account_id,
            argMax(account_type, version) AS account_type,
            argMax(account_normal, version) AS account_normal,
            argMax(active, version) AS active
          FROM ${this.schemaService.table(Analytics_constants_1.ACCOUNTS_DIM_TABLE)}
          GROUP BY organization_id, account_id
        ) AS a
          ON a.organization_id = d.organization_id
          AND a.account_id = d.account_id
        WHERE d.organization_id IN {organizationIds:Array(String)}
        GROUP BY d.organization_id, d.account_id,
          a.account_type, a.account_normal, a.active
      `,
            query_params: { organizationIds },
            format: 'JSONEachRow',
        });
        const data = (await rows.json());
        return (0, LedgerAnalyticsAggregation_1.aggregateFinancialTotals)(data.map((row) => ({
            organizationId: row.organizationId,
            accountType: row.accountType,
            accountNormal: row.accountNormal,
            active: Number(row.active),
            credit: Number(row.credit),
            debit: Number(row.debit),
        })));
    }
    buildTenantBalanceRowsQuery(tenantKnex) {
        return (tenantKnex('accounts_transactions as t')
            .join('accounts as a', 'a.id', 't.accountId')
            .where('a.active', 1)
            .where((query) => query
            .where('t.basis', AccountingBasis_1.AccountingBasis.Accrual)
            .orWhereNull('t.basis'))
            .groupBy('t.accountId', 'a.accountType')
            .select('a.accountType as accountType')
            .sum('credit as credit')
            .sum('debit as debit'));
    }
    async fetchTenantBalanceRows(organizationId) {
        const knex = this.tenantConnectionFactory.getTenantKnex(organizationId);
        const rows = await this.buildTenantBalanceRowsQuery(knex);
        return rows.map((row) => {
            const accountNormal = (0, LedgerAnalyticsAggregation_1.getAccountTypeMeta)(row.accountType)?.normal ?? 'debit';
            return {
                organizationId,
                accountType: row.accountType,
                accountNormal,
                active: 1,
                credit: Number(row.credit) || 0,
                debit: Number(row.debit) || 0,
            };
        });
    }
    async syncAccountsDim(organizationId, tenantKnex, accountIds) {
        const nowVersion = Date.now();
        let query = tenantKnex('accounts').select('id as id', 'accountType as accountType', 'active as active');
        if (accountIds && accountIds.length > 0) {
            query = query.whereIn('id', accountIds);
        }
        const accounts = await query;
        if (accounts.length === 0)
            return;
        const values = accounts.map((account) => ({
            organization_id: organizationId,
            account_id: account.id,
            account_type: account.accountType,
            account_normal: (0, LedgerAnalyticsAggregation_1.getAccountTypeMeta)(account.accountType)?.normal ?? 'debit',
            active: account.active ? 1 : 0,
            version: nowVersion,
        }));
        await this.clickhouseClient.insert({
            table: this.schemaService.table(Analytics_constants_1.ACCOUNTS_DIM_TABLE),
            values,
            format: 'JSONEachRow',
        });
    }
    async insertLedgerDeltas(organizationId, deltas) {
        const values = deltas
            .filter((d) => d.credit || d.debit)
            .map((delta) => ({
            organization_id: organizationId,
            account_id: delta.accountId,
            credit: delta.credit,
            debit: delta.debit,
        }));
        if (values.length === 0)
            return;
        await this.clickhouseClient.insert({
            table: this.schemaService.table(Analytics_constants_1.LEDGER_DELTA_TABLE),
            values,
            format: 'JSONEachRow',
        });
    }
    async rebuildOrganization(organizationId, tenantKnex) {
        const knex = tenantKnex ??
            this.tenantConnectionFactory.createTenantKnex(organizationId);
        const isThrowawayKnex = !tenantKnex;
        try {
            await this.rebuildOrganizationWithKnex(organizationId, knex);
        }
        finally {
            if (isThrowawayKnex) {
                await knex.destroy();
            }
        }
    }
    async rebuildOrganizationWithKnex(organizationId, knex) {
        const orgFilter = `'${organizationId.replace(/'/g, "\\'")}'`;
        await this.clickhouseClient.command({
            query: `ALTER TABLE ${this.schemaService.table(Analytics_constants_1.LEDGER_DELTA_TABLE)} DELETE WHERE organization_id = ${orgFilter}`,
        });
        await this.clickhouseClient.command({
            query: `ALTER TABLE ${this.schemaService.table(Analytics_constants_1.ACCOUNTS_DIM_TABLE)} DELETE WHERE organization_id = ${orgFilter}`,
        });
        await this.syncAccountsDim(organizationId, knex);
        let lastId = 0;
        while (true) {
            const page = (await knex('accounts_transactions')
                .select('id as id', 'accountId as accountId', 'credit as credit', 'debit as debit')
                .where('id', '>', lastId)
                .where((query) => query.where('basis', AccountingBasis_1.AccountingBasis.Accrual).orWhereNull('basis'))
                .orderBy('id')
                .limit(PAGE_SIZE));
            if (page.length === 0)
                break;
            lastId = page[page.length - 1].id;
            const values = page.map((row) => ({
                organization_id: organizationId,
                account_id: row.accountId,
                credit: Number(row.credit) || 0,
                debit: Number(row.debit) || 0,
            }));
            await this.clickhouseClient.insert({
                table: this.schemaService.table(Analytics_constants_1.LEDGER_DELTA_TABLE),
                values,
                format: 'JSONEachRow',
            });
        }
    }
};
exports.LedgerAnalyticsSyncService = LedgerAnalyticsSyncService;
exports.LedgerAnalyticsSyncService = LedgerAnalyticsSyncService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Analytics_constants_1.CLICKHOUSE_CLIENT)),
    __metadata("design:paramtypes", [Function, ClickHouseSchema_service_1.ClickHouseSchemaService,
        TenantConnectionFactory_1.TenantConnectionFactory])
], LedgerAnalyticsSyncService);
//# sourceMappingURL=LedgerAnalyticsSync.service.js.map