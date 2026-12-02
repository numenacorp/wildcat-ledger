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
exports.LedgerEntriesService = exports.FEED_MAX_PAGE_SIZE = exports.LINES_MAX_PAGE_SIZE = void 0;
const common_1 = require("@nestjs/common");
const TenancyDB_constants_1 = require("../../Tenancy/TenancyDB/TenancyDB.constants");
const LedgerRows_service_1 = require("../common/LedgerRows.service");
const ExtLines_service_1 = require("../common/ExtLines.service");
const chunks_1 = require("../common/chunks");
const decimal_1 = require("../common/decimal");
const timestamps_1 = require("../common/timestamps");
const LedgerExt_constants_1 = require("../LedgerExt.constants");
const ExtAccountTree_service_1 = require("../Accounts/ExtAccountTree.service");
const LedgerAccounts_service_1 = require("../Accounts/LedgerAccounts.service");
exports.LINES_MAX_PAGE_SIZE = 200;
exports.FEED_MAX_PAGE_SIZE = 50000;
const OWN_DOCUMENT_TABLES = [
    ['Bill', 'ext_trade_documents'],
    ['SaleInvoice', 'ext_trade_documents'],
    ['VendorCredit', 'ext_trade_documents'],
    ['CreditNote', 'ext_trade_documents'],
    ['BillPayment', 'ext_payments'],
    ['PaymentReceive', 'ext_payments'],
];
const OWN_DOCUMENT_LINES = [
    ['Bill', LedgerExt_constants_1.ExtRecordKind.BillEntry],
    ['SaleInvoice', LedgerExt_constants_1.ExtRecordKind.SaleInvoiceEntry],
    ['VendorCredit', LedgerExt_constants_1.ExtRecordKind.VendorCreditEntry],
    ['CreditNote', LedgerExt_constants_1.ExtRecordKind.CreditNoteEntry],
];
const paging = (query, maxPageSize) => ({
    page: Math.max(1, Number(query.page) || 1),
    pageSize: Math.min(Math.max(1, Number(query.pageSize) || 50), maxPageSize),
});
const SOURCE_TYPES = {
    FixedAssetValueUpdate: 'fixed_asset',
};
const sourceTypeOf = (referenceType) => SOURCE_TYPES[referenceType] ??
    LedgerRows_service_1.REFERENCE_TYPE_KINDS[referenceType] ??
    String(referenceType)
        .replace(/([a-z])([A-Z])/g, '$1_$2')
        .toLowerCase();
let LedgerEntriesService = class LedgerEntriesService {
    constructor(tenantKnex, ledgerRows, lines, tree, accounts) {
        this.tenantKnex = tenantKnex;
        this.ledgerRows = ledgerRows;
        this.lines = lines;
        this.tree = tree;
        this.accounts = accounts;
    }
    async feed(query) {
        const { page, pageSize } = paging(query, exports.FEED_MAX_PAGE_SIZE);
        const knex = this.tenantKnex();
        const postedOn = this.ledgerRows.postedOn(knex);
        const direction = String(query.order).toLowerCase() === 'asc' ? 'asc' : 'desc';
        const range = await this.rangeOf(query);
        const groups = () => this.ledgerRows
            .applyRange(this.ledgerRows.rows(), range)
            .groupBy('t.reference_type', 't.reference_id', postedOn)
            .select('t.reference_type as referenceType', 't.reference_id as referenceId', knex.raw('? as ??', [postedOn, 'postedOn']), knex.raw('MIN(??) as ??', ['t.id', 'firstRowId']));
        const [{ total }] = await knex.from(groups().as('g')).count({ total: '*' });
        const selected = await knex
            .from(groups().as('g'))
            .orderBy([
            { column: 'postedOn', order: direction },
            { column: 'firstRowId', order: direction },
        ])
            .limit(pageSize)
            .offset((page - 1) * pageSize);
        const idSets = new Map();
        selected.forEach((group) => {
            const ids = idSets.get(group.referenceType) ?? new Set();
            ids.add(Number(group.referenceId));
            idSets.set(group.referenceType, ids);
        });
        const idsByType = new Map([...idSets].map(([type, ids]) => [type, [...ids]]));
        const rowsByKey = new Map();
        for (const [referenceType, referenceIds] of idsByType) {
            const rows = await (0, chunks_1.inChunks)(referenceIds, (run) => this.lineRows(this.ledgerRows
                .applyRange(this.ledgerRows.rows(), range)
                .where('t.reference_type', referenceType)
                .whereIn('t.reference_id', run)
                .orderBy([
                { column: 't.index', order: 'asc' },
                { column: 't.id', order: 'asc' },
            ])));
            rows.forEach((row) => {
                const key = `${referenceType}:${row.sourceId}:${row.postedOn}`;
                const list = rowsByKey.get(key);
                if (list)
                    list.push(row);
                else
                    rowsByKey.set(key, [row]);
            });
        }
        const journals = await (0, chunks_1.inChunks)(idsByType.get('Journal') ?? [], (run) => knex('manual_journals').whereIn('id', run));
        const journalById = new Map(journals.map((j) => [Number(j.id), j]));
        const ownById = new Map();
        for (const [referenceType, table] of OWN_DOCUMENT_TABLES) {
            const own = await (0, chunks_1.inChunks)(idsByType.get(referenceType) ?? [], (run) => knex(table).whereIn('id', run));
            own.forEach((row) => ownById.set(`${referenceType}:${Number(row.id)}`, row));
        }
        const described = await this.descriptions(idsByType);
        const data = selected.map((group) => {
            const entries = rowsByKey.get(`${group.referenceType}:${Number(group.referenceId)}:${group.postedOn}`) ?? [];
            const own = ownById.get(`${group.referenceType}:${Number(group.referenceId)}`);
            const journal = group.referenceType === 'Journal'
                ? journalById.get(Number(group.referenceId))
                : undefined;
            return {
                sourceType: sourceTypeOf(group.referenceType),
                sourceId: Number(group.referenceId),
                number: journal?.journalNumber ?? own?.number ?? entries[0]?.number ?? null,
                postedOn: group.postedOn,
                description: journal?.description ??
                    own?.note ??
                    described.get(`${group.referenceType}:${Number(group.referenceId)}`) ??
                    null,
                reference: journal?.reference ?? own?.reference ?? entries[0]?.reference ?? null,
                entries: entries.map(({ referenceType: _r, number: _n, reference: _f, ...line }) => line),
            };
        });
        return { data, pagination: { total: Number(total), page, pageSize } };
    }
    async accountLines(accountId, query) {
        await this.accounts.nodeOrThrow(accountId);
        const { page, pageSize } = paging(query, exports.LINES_MAX_PAGE_SIZE);
        const knex = this.tenantKnex();
        const range = await this.rangeOf(query);
        const scope = () => this.ledgerRows
            .applyRange(this.ledgerRows.rows(), range)
            .where('t.account_id', accountId);
        const [{ total }] = await scope().count({ total: '*' });
        const rows = await this.lineRows(scope()
            .orderBy([
            { column: this.ledgerRows.postedOn(knex), order: 'desc' },
            { column: 't.id', order: 'desc' },
        ])
            .limit(pageSize)
            .offset((page - 1) * pageSize));
        return {
            data: rows.map(({ referenceType: _r, number: _n, reference: _f, ...line }) => line),
            pagination: { total: Number(total), page, pageSize },
        };
    }
    async rangeOf(query) {
        const defaults = await this.accounts.ledgerDefaults();
        return {
            basis: query.basis ?? defaults.basis,
            from: query.from ? (0, timestamps_1.toPlainDate)(query.from) : null,
            to: query.to ? (0, timestamps_1.toPlainDate)(query.to) : null,
            notBefore: query.includeBeforeStart === 'true' ? null : defaults.booksStartOn,
        };
    }
    async descriptions(idsByType) {
        const knex = this.tenantKnex();
        const described = new Map();
        const openings = await (0, chunks_1.inChunks)(idsByType.get('OpeningBalance') ?? [], (run) => knex('ext_opening_balances as o')
            .leftJoin('ext_account_tree as n', 'n.account_id', 'o.account_id')
            .whereIn('o.id', run)
            .select('o.id as id', 'n.name as name'));
        openings.forEach((row) => described.set(`OpeningBalance:${Number(row.id)}`, `Opening balance for ${row.name ?? 'an account'}`));
        const fundings = await (0, chunks_1.inChunks)(idsByType.get('RecordFunding') ?? [], (run) => knex('ext_opening_balances as o')
            .leftJoin('ext_fixed_assets as a', function joinAsset() {
            this.on('a.id', '=', 'o.source_id').andOnVal('o.source', '=', 'fixed_asset');
        })
            .leftJoin('ext_loans as l', function joinLoan() {
            this.on('l.id', '=', 'o.source_id').andOnVal('o.source', '=', 'loan');
        })
            .whereIn('o.id', run)
            .select('o.id as id', 'o.source as source', 'a.name as assetName', 'l.name as loanName'));
        fundings.forEach((row) => described.set(`RecordFunding:${Number(row.id)}`, row.source === 'loan'
            ? `Proceeds of ${row.loanName ?? 'a loan'}`
            : `Purchase of ${row.assetName ?? 'a fixed asset'}`));
        const updates = await (0, chunks_1.inChunks)(idsByType.get('FixedAssetValueUpdate') ?? [], (run) => knex('ext_asset_value_updates as u')
            .leftJoin('ext_fixed_assets as a', 'a.id', 'u.asset_id')
            .whereIn('u.id', run)
            .select('u.id as id', 'u.note as note', 'a.name as name'));
        updates.forEach((row) => described.set(`FixedAssetValueUpdate:${Number(row.id)}`, `Depreciation - ${row.name ?? ''}${row.note ? ` (Memo: ${row.note})` : ''}`));
        return described;
    }
    async lineRows(query) {
        const knex = this.tenantKnex();
        const rows = await query.select('t.id as id', 't.reference_type as referenceType', 't.reference_id as referenceId', 't.account_id as accountId', 't.index as lineIndex', 't.index_group as lineGroup', 't.transaction_number as number', 't.reference_number as reference', knex.raw('CAST(COALESCE(??, 0) AS CHAR) as ??', ['t.debit', 'debit']), knex.raw('CAST(COALESCE(??, 0) AS CHAR) as ??', ['t.credit', 'credit']), knex.raw('? as ??', [this.ledgerRows.postedOn(knex), 'postedOn']));
        if (rows.length === 0)
            return [];
        const rowIds = rows.map((row) => Number(row.id));
        const journalIds = [
            ...new Set(rows
                .filter((row) => row.referenceType === 'Journal')
                .map((row) => Number(row.referenceId))),
        ];
        const idsOf = (referenceType) => [
            ...new Set(rows
                .filter((row) => row.referenceType === referenceType)
                .map((row) => Number(row.referenceId))),
        ];
        const [nodes, journalLines, documentLines, trackingRows] = await Promise.all([
            this.tree.list(),
            this.lines.listMany(LedgerExt_constants_1.ExtRecordKind.ManualJournalEntry, journalIds),
            Promise.all(OWN_DOCUMENT_LINES.map(async ([referenceType, kind]) => ({
                referenceType,
                lines: await this.lines.listMany(kind, idsOf(referenceType)),
            }))),
            (0, chunks_1.inChunks)(rowIds, (run) => knex('account_transaction_tracking_categories as l')
                .join('tracking_categories as c', 'c.id', 'l.category_id')
                .join('tracking_category_options as o', 'o.id', 'l.option_id')
                .leftJoin('ext_tracking_option_names as n', 'n.option_id', 'o.id')
                .whereIn('l.account_transaction_id', run)
                .orderBy('c.name')
                .select('l.account_transaction_id as rowId', 'c.name as category', 'o.name as option', 'n.name as optionName')),
        ]);
        const lineIdOf = new Map();
        journalLines.forEach((lines, journalId) => lines.forEach((line) => lineIdOf.set(`Journal:${journalId}:${line.index}`, line.id)));
        documentLines.forEach(({ referenceType, lines: byDocument }) => byDocument.forEach((lines, documentId) => lines.forEach((line) => lineIdOf.set(`${referenceType}:${documentId}:${line.index}`, line.id))));
        const nodeById = new Map(nodes.map((node) => [node.accountId, node]));
        const trackingByRow = new Map();
        trackingRows.forEach((t) => {
            const rowId = Number(t.rowId);
            trackingByRow.set(rowId, [
                ...(trackingByRow.get(rowId) ?? []),
                {
                    category: t.category,
                    option: t.option,
                    optionName: t.optionName ?? t.option,
                },
            ]);
        });
        return rows.map((row) => {
            const node = nodeById.get(Number(row.accountId));
            const lineNumber = row.referenceType === 'Journal' ? row.lineIndex : row.lineGroup;
            const lineId = lineIdOf.get(`${row.referenceType}:${Number(row.referenceId)}:${Number(lineNumber)}`);
            return {
                id: Number(row.id),
                lineId: lineId ?? null,
                referenceType: row.referenceType,
                sourceType: sourceTypeOf(row.referenceType),
                sourceId: Number(row.referenceId),
                number: row.number ?? null,
                reference: row.reference ?? null,
                account: {
                    id: Number(row.accountId),
                    code: node?.code ?? null,
                    name: node?.name ?? null,
                },
                debit: (0, decimal_1.fromThousandths)((0, decimal_1.toThousandths)(String(row.debit))),
                credit: (0, decimal_1.fromThousandths)((0, decimal_1.toThousandths)(String(row.credit))),
                postedOn: row.postedOn,
                tracking: trackingByRow.get(Number(row.id)) ?? [],
            };
        });
    }
};
exports.LedgerEntriesService = LedgerEntriesService;
exports.LedgerEntriesService = LedgerEntriesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [Function, LedgerRows_service_1.LedgerRowsService,
        ExtLines_service_1.ExtLinesService,
        ExtAccountTree_service_1.ExtAccountTreeService,
        LedgerAccounts_service_1.LedgerAccountsService])
], LedgerEntriesService);
//# sourceMappingURL=LedgerEntries.service.js.map