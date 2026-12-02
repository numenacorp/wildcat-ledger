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
exports.TradeLedgerService = exports.APPLICATIONS_TABLE = exports.ALLOCATIONS_TABLE = exports.PAYMENTS_TABLE = exports.DOCUMENTS_TABLE = void 0;
const common_1 = require("@nestjs/common");
const nestjs_cls_1 = require("nestjs-cls");
const TenancyDB_constants_1 = require("../../Tenancy/TenancyDB/TenancyDB.constants");
const ExtLines_service_1 = require("../common/ExtLines.service");
const LedgerPostings_service_1 = require("../common/LedgerPostings.service");
const money_1 = require("../common/money");
const ServiceError_1 = require("../../Items/ServiceError");
const books_constants_1 = require("../Books/books.constants");
const markedAccounts_1 = require("../Accounts/markedAccounts");
const ExtMarkedAccounts_service_1 = require("../Accounts/ExtMarkedAccounts.service");
const ExtTracking_service_1 = require("../Tracking/ExtTracking.service");
const LedgerWorkspaces_service_1 = require("../Workspaces/LedgerWorkspaces.service");
const trade_config_1 = require("./trade.config");
const trade_constants_1 = require("./trade.constants");
exports.DOCUMENTS_TABLE = 'ext_trade_documents';
exports.PAYMENTS_TABLE = 'ext_payments';
exports.ALLOCATIONS_TABLE = 'ext_payment_allocations';
exports.APPLICATIONS_TABLE = 'ext_credit_applications';
let TradeLedgerService = class TradeLedgerService {
    constructor(tenantKnex, cls, postings, lines, tracking, marked, workspaces) {
        this.tenantKnex = tenantKnex;
        this.cls = cls;
        this.postings = postings;
        this.lines = lines;
        this.tracking = tracking;
        this.marked = marked;
        this.workspaces = workspaces;
    }
    async snapshot(config, documentId, trx) {
        const lines = await this.lines.list(config.lineKind, documentId, trx);
        const tracking = await this.tracking.ofLines(lines.map((line) => line.id), trx);
        return lines.map((line) => ({
            lineId: line.id,
            accountId: line.accountId,
            cents: (0, money_1.toCents)(line.amount ?? '0').toString(),
            lineIndex: line.index,
            tracking: (tracking.get(line.id) ?? []).map((t) => ({
                categoryId: t.categoryId,
                optionId: t.optionId,
            })),
        }));
    }
    async sharedSnapshot(config, documentId, cents, trx) {
        const lines = await this.snapshot(config, documentId, trx);
        const unpaid = lines.map((line) => BigInt(line.cents));
        const earlier = config.credit
            ? await trx(exports.APPLICATIONS_TABLE)
                .where({ sourceKind: config.documentKind, sourceId: documentId })
                .whereNull('deleted_at')
                .select('amount as amount', 'source_lines as lines')
            : [
                ...(await trx(`${exports.ALLOCATIONS_TABLE} as a`)
                    .join(`${exports.PAYMENTS_TABLE} as p`, 'p.id', 'a.payment_id')
                    .where('a.document_id', documentId)
                    .where('p.kind', config.paymentKind)
                    .whereNull('p.deleted_at')
                    .select('a.amount as amount', 'a.lines as lines')),
                ...(await trx(exports.APPLICATIONS_TABLE)
                    .where({ documentId })
                    .whereNull('deleted_at')
                    .select('amount as amount', 'lines as lines')),
            ];
        for (const allocation of earlier) {
            for (const paid of this.shares(allocation)) {
                const at = lines.findIndex((line) => paid.lineId !== undefined
                    ? line.lineId === paid.lineId
                    : line.lineIndex === paid.lineIndex);
                if (at !== -1)
                    unpaid[at] -= BigInt(paid.share);
            }
        }
        const left = unpaid.reduce((sum, line) => sum + line, 0n);
        const shares = (0, money_1.shareOut)(cents, left === 0n ? lines.map((line) => BigInt(line.cents)) : unpaid);
        return lines.map((line, n) => ({ ...line, share: shares[n].toString() }));
    }
    shares(allocation) {
        const lines = JSON.parse(allocation.lines || '[]');
        if (lines.every((line) => line.share !== undefined)) {
            return lines;
        }
        const shares = (0, money_1.shareOut)((0, money_1.toCents)(String(allocation.amount)), lines.map((line) => BigInt(line.cents)));
        return lines.map((line, n) => ({ ...line, share: shares[n].toString() }));
    }
    async cashLines(config, allocation, trx) {
        const held = this.shares(allocation);
        const current = await this.snapshot(config, Number(allocation.documentId), trx);
        const tagsNow = new Map(current.map((line) => [line.lineId, line.tracking]));
        return held.map((line) => line.lineId !== undefined && tagsNow.has(line.lineId)
            ? { ...line, tracking: tagsNow.get(line.lineId) }
            : line);
    }
    async paidOn(config, documentId, trx, exceptPaymentId) {
        const knex = trx ?? this.tenantKnex();
        const applied = await knex(exports.APPLICATIONS_TABLE)
            .where(config.credit
            ? { sourceKind: config.documentKind, sourceId: documentId }
            : { documentId })
            .whereNull('deleted_at')
            .select('amount as amount');
        const query = knex(`${exports.ALLOCATIONS_TABLE} as a`)
            .join(`${exports.PAYMENTS_TABLE} as p`, 'p.id', 'a.payment_id')
            .where('a.document_id', documentId)
            .where('p.kind', config.paymentKind)
            .whereNull('p.deleted_at')
            .select('a.amount as amount');
        if (exceptPaymentId !== undefined)
            query.whereNot('p.id', exceptPaymentId);
        const rows = config.credit ? applied : [...(await query), ...applied];
        return rows.reduce((sum, row) => sum + (0, money_1.toCents)(String(row.amount)), 0n);
    }
    async postDocument(config, documentId, trx) {
        const document = await trx(exports.DOCUMENTS_TABLE)
            .where({ id: documentId, kind: config.documentKind })
            .first();
        if (!document || document.voidedAt) {
            await this.postings.remove(config.documentReference, documentId, trx);
            return;
        }
        const sign = (config.side === trade_constants_1.TradeSide.Payable ? 1n : -1n) *
            (config.credit ? -1n : 1n);
        const lines = await this.snapshot(config, documentId, trx);
        const total = lines.reduce((sum, line) => sum + BigInt(line.cents), 0n);
        const postedOn = await this.entryDay(document);
        const postings = document.opening
            ? total === 0n
                ? []
                : [
                    {
                        accountId: await this.openingEquityAccountId(trx),
                        cents: sign * total,
                        postedOn,
                        basis: 'accrual',
                    },
                ]
            : lines.map((line) => ({
                accountId: line.accountId,
                cents: sign * BigInt(line.cents),
                postedOn,
                basis: 'accrual',
                lineIndex: line.lineIndex,
                tracking: line.tracking,
            }));
        if (total !== 0n) {
            postings.push({
                accountId: await this.controlAccountId(config, trx),
                cents: -sign * total,
                postedOn,
                basis: 'accrual',
                contactId: Number(document.partyId),
            });
        }
        if (config.credit) {
            for (const application of await this.applicationsFrom(config.documentKind, documentId, trx)) {
                const to = await this.cashLines(config.appliesTo, application, trx);
                const from = await this.cashLines(config, {
                    lines: application.sourceLines,
                    amount: application.amount,
                    documentId,
                }, trx);
                for (const [lines, direction] of [
                    [to, -sign],
                    [from, sign],
                ]) {
                    for (const line of lines) {
                        postings.push({
                            accountId: line.accountId,
                            cents: direction * BigInt(line.share),
                            postedOn: application.appliedOn,
                            basis: 'cash',
                            lineIndex: line.lineIndex,
                            tracking: line.tracking,
                        });
                    }
                }
            }
        }
        await this.postings.replace(await this.context(config.documentReference, documentId, document.number, document.reference), postings, trx);
    }
    async postPayment(config, paymentId, trx) {
        const payment = await trx(exports.PAYMENTS_TABLE)
            .where({ id: paymentId, kind: config.paymentKind })
            .first();
        if (!payment || payment.deletedAt) {
            await this.postings.remove(config.paymentReference, paymentId, trx);
            return;
        }
        const parts = await trx(exports.ALLOCATIONS_TABLE)
            .where({ paymentId })
            .orderBy('index');
        const allocations = parts.filter((part) => part.documentId !== null);
        const accountParts = parts.filter((part) => part.documentId === null);
        const documents = allocations.length
            ? await trx(exports.DOCUMENTS_TABLE).whereIn('id', allocations.map((a) => a.documentId))
            : [];
        const documentById = new Map(documents.map((document) => [Number(document.id), document]));
        const amount = (0, money_1.toCents)(String(payment.amount));
        const allocated = parts.reduce((sum, a) => sum + (0, money_1.toCents)(String(a.amount)), 0n);
        const applications = await this.applicationsFrom(config.paymentKind, paymentId, trx);
        const postings = amount === 0n
            ? []
            : config.side === trade_constants_1.TradeSide.Payable
                ? await this.billPaymentPostings(config, payment, allocations, documentById, amount - allocated, trx, applications)
                : await this.invoicePaymentPostings(config, payment, allocations, documentById, amount - allocated, trx, accountParts, applications);
        await this.postings.replace(await this.context(config.paymentReference, paymentId, null, payment.reference), postings, trx);
    }
    async repostPaymentsOf(config, documentId, trx) {
        const rows = await trx(`${exports.ALLOCATIONS_TABLE} as a`)
            .join(`${exports.PAYMENTS_TABLE} as p`, 'p.id', 'a.payment_id')
            .where('a.document_id', documentId)
            .where('p.kind', config.paymentKind)
            .distinct('p.id as id');
        const applied = await trx(exports.APPLICATIONS_TABLE)
            .where({ documentId })
            .whereNull('deleted_at')
            .distinct('source_kind as kind', 'source_id as id');
        const credits = (0, trade_config_1.creditsOf)(config);
        for (const source of applied) {
            if (source.kind === config.paymentKind)
                rows.push({ id: source.id });
            else if (source.kind === credits.documentKind) {
                await this.postDocument(credits, Number(source.id), trx);
            }
        }
        const live = rows.length
            ? await trx(exports.PAYMENTS_TABLE)
                .whereIn('id', [...new Set(rows.map((row) => Number(row.id)))])
                .orderBy('id')
                .forUpdate()
            : [];
        for (const payment of live) {
            if (!payment.deletedAt) {
                await this.postPayment(config, Number(payment.id), trx);
            }
        }
    }
    async billPaymentPostings(config, payment, allocations, billById, excess, trx, applications = []) {
        const postings = [];
        const from = payment.accountId !== null && payment.accountId !== undefined
            ? Number(payment.accountId)
            : await this.marked.get('payments-out-clearing', trx);
        const payable = allocations.length || excess !== 0n
            ? await this.controlAccountId(config, trx)
            : 0;
        for (const allocation of allocations) {
            const cents = (0, money_1.toCents)(String(allocation.amount));
            const bill = billById.get(Number(allocation.documentId));
            postings.push({
                accountId: payable,
                cents,
                postedOn: payment.paidOn,
                basis: 'accrual',
                contactId: Number(bill.partyId),
            }, {
                accountId: from,
                cents: -cents,
                postedOn: payment.paidOn,
                basis: 'accrual',
            });
            for (const line of await this.cashLines(config, allocation, trx)) {
                postings.push({
                    accountId: line.accountId,
                    cents: BigInt(line.share),
                    postedOn: payment.paidOn,
                    basis: 'cash',
                    lineIndex: line.lineIndex,
                    tracking: line.tracking,
                });
            }
            postings.push({
                accountId: from,
                cents: -cents,
                postedOn: payment.paidOn,
                basis: 'cash',
            });
        }
        if (excess !== 0n || applications.length) {
            const unapplied = await this.unappliedAccountId(config, trx);
            const paidOn = payment.paidOn;
            if (excess !== 0n) {
                postings.push({
                    accountId: payable,
                    cents: excess,
                    postedOn: paidOn,
                    basis: 'accrual',
                    contactId: this.partyOf(payment),
                }, {
                    accountId: from,
                    cents: -excess,
                    postedOn: paidOn,
                    basis: 'accrual',
                }, {
                    accountId: unapplied,
                    cents: excess,
                    postedOn: paidOn,
                    basis: 'cash',
                }, { accountId: from, cents: -excess, postedOn: paidOn, basis: 'cash' });
            }
            for (const application of applications) {
                for (const line of await this.cashLines(config, application, trx)) {
                    postings.push({
                        accountId: line.accountId,
                        cents: BigInt(line.share),
                        postedOn: application.appliedOn,
                        basis: 'cash',
                        lineIndex: line.lineIndex,
                        tracking: line.tracking,
                    });
                }
                postings.push({
                    accountId: unapplied,
                    cents: -(0, money_1.toCents)(String(application.amount)),
                    postedOn: application.appliedOn,
                    basis: 'cash',
                });
            }
        }
        return postings;
    }
    async invoicePaymentPostings(config, payment, allocations, invoiceById, excess, trx, accountParts = [], applications = []) {
        const postings = [];
        const paidOn = payment.paidOn;
        const redeemed = payment.method === trade_config_1.CREDIT_BALANCE_METHOD;
        const named = redeemed ? payment.redemptionAccountId : payment.accountId;
        const into = named !== null && named !== undefined
            ? Number(named)
            : await this.marked.get(redeemed ? 'unearned-revenue' : 'payments-in-clearing', trx);
        const receivable = allocations.length || excess !== 0n
            ? await this.controlAccountId(config, trx)
            : 0;
        const cashInto = redeemed && allocations.length
            ? await this.marked.get('sales', trx)
            : into;
        for (const allocation of allocations) {
            const cents = (0, money_1.toCents)(String(allocation.amount));
            const invoice = invoiceById.get(Number(allocation.documentId));
            postings.push({ accountId: into, cents, postedOn: paidOn, basis: 'accrual' }, {
                accountId: receivable,
                cents: -cents,
                postedOn: paidOn,
                basis: 'accrual',
                contactId: Number(invoice.partyId),
            }, { accountId: cashInto, cents, postedOn: paidOn, basis: 'cash' });
            for (const line of await this.cashLines(config, allocation, trx)) {
                postings.push({
                    accountId: line.accountId,
                    cents: -BigInt(line.share),
                    postedOn: paidOn,
                    basis: 'cash',
                    lineIndex: line.lineIndex,
                    tracking: line.tracking,
                });
            }
        }
        for (const part of accountParts) {
            const cents = (0, money_1.toCents)(String(part.amount));
            postings.push({ accountId: into, cents, postedOn: paidOn, basis: null }, {
                accountId: Number(part.accountId),
                cents: -cents,
                postedOn: paidOn,
                basis: null,
                note: part.memo ?? undefined,
            });
        }
        if (excess !== 0n || applications.length) {
            const unapplied = await this.unappliedAccountId(config, trx);
            if (excess !== 0n) {
                postings.push({
                    accountId: into,
                    cents: excess,
                    postedOn: paidOn,
                    basis: 'accrual',
                }, {
                    accountId: receivable,
                    cents: -excess,
                    postedOn: paidOn,
                    basis: 'accrual',
                    contactId: this.partyOf(payment),
                }, { accountId: into, cents: excess, postedOn: paidOn, basis: 'cash' }, {
                    accountId: unapplied,
                    cents: -excess,
                    postedOn: paidOn,
                    basis: 'cash',
                });
            }
            for (const application of applications) {
                postings.push({
                    accountId: unapplied,
                    cents: (0, money_1.toCents)(String(application.amount)),
                    postedOn: application.appliedOn,
                    basis: 'cash',
                });
                for (const line of await this.cashLines(config, application, trx)) {
                    postings.push({
                        accountId: line.accountId,
                        cents: -BigInt(line.share),
                        postedOn: application.appliedOn,
                        basis: 'cash',
                        lineIndex: line.lineIndex,
                        tracking: line.tracking,
                    });
                }
            }
        }
        return postings;
    }
    async applicationsFrom(sourceKind, sourceId, trx) {
        return trx(exports.APPLICATIONS_TABLE)
            .where({ sourceKind, sourceId })
            .whereNull('deleted_at')
            .orderBy('id');
    }
    partyOf(payment) {
        return payment.partyId === null || payment.partyId === undefined
            ? undefined
            : Number(payment.partyId);
    }
    async unappliedAccountId(config, trx) {
        const payable = config.side === trade_constants_1.TradeSide.Payable;
        const marked = await this.marked.find(payable ? 'unapplied-cash-expense' : 'unapplied-cash-income', trx);
        return (marked ??
            this.marked.get(payable ? 'uncategorized-expense' : 'uncategorized-income', trx));
    }
    async entryDay(document) {
        if (!document.opening)
            return document.postedOn;
        const workspace = await this.workspaces.findByOrganization(this.cls.get('organizationId'));
        return workspace?.booksStartOn ?? document.postedOn;
    }
    async openingEquityAccountId(trx) {
        const account = await trx('accounts')
            .where({ slug: books_constants_1.OPENING_EQUITY_SLUG })
            .first('id');
        if (!account) {
            throw new ServiceError_1.ServiceError(markedAccounts_1.MARKED_ACCOUNT_ERRORS.ACCOUNT_NOT_MARKED, `The chart marks no account as "${books_constants_1.OPENING_EQUITY_SLUG}", which this write posts to.`, { slug: books_constants_1.OPENING_EQUITY_SLUG });
        }
        return Number(account.id);
    }
    async controlAccountId(config, trx) {
        const account = await trx('accounts as a')
            .join('ext_account_tree as n', 'n.account_id', 'a.id')
            .where('a.account_type', config.side === trade_constants_1.TradeSide.Payable
            ? 'accounts-payable'
            : 'accounts-receivable')
            .orderBy('a.id')
            .first('a.id as id');
        return Number(account.id);
    }
    async context(referenceType, referenceId, number, reference) {
        const workspace = await this.workspaces.findByOrganization(this.cls.get('organizationId'));
        return {
            referenceType,
            referenceId,
            currencyCode: workspace?.baseCurrency,
            number: number ?? null,
            reference: reference ?? null,
        };
    }
};
exports.TradeLedgerService = TradeLedgerService;
exports.TradeLedgerService = TradeLedgerService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [Function, nestjs_cls_1.ClsService,
        LedgerPostings_service_1.LedgerPostingsService,
        ExtLines_service_1.ExtLinesService,
        ExtTracking_service_1.ExtTrackingService,
        ExtMarkedAccounts_service_1.ExtMarkedAccountsService,
        LedgerWorkspaces_service_1.LedgerWorkspacesService])
], TradeLedgerService);
//# sourceMappingURL=TradeLedger.service.js.map