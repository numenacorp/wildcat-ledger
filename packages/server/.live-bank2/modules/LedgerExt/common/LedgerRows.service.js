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
exports.LedgerRowsService = exports.REFERENCE_TYPE_KINDS = void 0;
const common_1 = require("@nestjs/common");
const TenancyDB_constants_1 = require("../../Tenancy/TenancyDB/TenancyDB.constants");
const LedgerExt_constants_1 = require("../LedgerExt.constants");
exports.REFERENCE_TYPE_KINDS = {
    Journal: LedgerExt_constants_1.ExtRecordKind.ManualJournal,
    Bill: LedgerExt_constants_1.ExtRecordKind.Bill,
    BillPayment: LedgerExt_constants_1.ExtRecordKind.BillPayment,
    SaleInvoice: LedgerExt_constants_1.ExtRecordKind.SaleInvoice,
    PaymentReceive: LedgerExt_constants_1.ExtRecordKind.PaymentReceived,
    VendorCredit: LedgerExt_constants_1.ExtRecordKind.VendorCredit,
    CreditNote: LedgerExt_constants_1.ExtRecordKind.CreditNote,
};
const POSTED_TABLE = 'ext_posted_accounts';
let LedgerRowsService = class LedgerRowsService {
    constructor(tenantKnex) {
        this.tenantKnex = tenantKnex;
    }
    rows(trx) {
        const knex = trx ?? this.tenantKnex();
        const kindCase = Object.entries(exports.REFERENCE_TYPE_KINDS)
            .map(([referenceType, kind]) => `WHEN '${referenceType}' THEN '${kind}'`)
            .join(' ');
        return knex('accounts_transactions as t').leftJoin('ext_documents as d', function joinDocument() {
            this.on('d.record_id', '=', 't.reference_id').andOn('d.kind', '=', knex.raw(`CASE ?? ${kindCase} ELSE NULL END`, ['t.reference_type']));
        });
    }
    postedOn(knex) {
        return knex.raw("DATE_FORMAT(??, '%Y-%m-%d')", ['t.date']);
    }
    applyRange(query, range, trx) {
        const knex = trx ?? this.tenantKnex();
        const postedOn = this.postedOn(knex);
        query.where(function basis() {
            this.whereNull('t.basis').orWhere('t.basis', range.basis);
        });
        if (range.from)
            query.where(postedOn, '>=', range.from);
        if (range.notBefore)
            query.where(postedOn, '>=', range.notBefore);
        if (range.to)
            query.where(postedOn, '<=', range.to);
        if (range.trackingOptionIds) {
            query.whereIn('t.id', knex('account_transaction_tracking_categories')
                .whereIn('optionId', [0, ...range.trackingOptionIds])
                .select('accountTransactionId'));
        }
        return query;
    }
    async balances(range, trx) {
        const knex = trx ?? this.tenantKnex();
        const rows = await this.applyRange(this.rows(trx), range, trx)
            .groupBy('t.account_id')
            .select('t.account_id as accountId', knex.raw('CAST(COALESCE(SUM(??), 0) AS CHAR) as ??', [
            't.debit',
            'debit',
        ]), knex.raw('CAST(COALESCE(SUM(??), 0) AS CHAR) as ??', [
            't.credit',
            'credit',
        ]));
        return new Map(rows.map((row) => [
            Number(row.accountId),
            { debit: String(row.debit), credit: String(row.credit) },
        ]));
    }
    async postedAccountIds(trx) {
        const knex = trx ?? this.tenantKnex();
        const [rows, remembered] = await Promise.all([
            knex('accounts_transactions')
                .distinct('accountId')
                .whereNotNull('accountId'),
            knex(POSTED_TABLE).select('accountId'),
        ]);
        return new Set([...rows, ...remembered].map((row) => Number(row.accountId)));
    }
    async rememberPosted(accountIds, trx) {
        const ids = [...new Set(accountIds)].sort((a, b) => a - b);
        if (ids.length === 0)
            return;
        await trx(POSTED_TABLE)
            .insert(ids.map((accountId) => ({ accountId })))
            .onConflict('accountId')
            .ignore();
    }
};
exports.LedgerRowsService = LedgerRowsService;
exports.LedgerRowsService = LedgerRowsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [Function])
], LedgerRowsService);
//# sourceMappingURL=LedgerRows.service.js.map