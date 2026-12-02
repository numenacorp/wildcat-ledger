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
exports.LedgerTrackingLinksService = void 0;
const common_1 = require("@nestjs/common");
const ServiceError_1 = require("../../Items/ServiceError");
const ExtAudit_service_1 = require("../common/ExtAudit.service");
const ExtUnitOfWork_service_1 = require("../common/ExtUnitOfWork.service");
const ExtLock_service_1 = require("../Lock/ExtLock.service");
const LedgerExt_constants_1 = require("../LedgerExt.constants");
const chunks_1 = require("../common/chunks");
const TradeLedger_service_1 = require("../Trade/TradeLedger.service");
const ExtTracking_service_1 = require("./ExtTracking.service");
const tracking_constants_1 = require("./tracking.constants");
const JOURNAL_REFERENCE = 'Journal';
let LedgerTrackingLinksService = class LedgerTrackingLinksService {
    constructor(uow, tracking, tradeLedger, lock, audit) {
        this.uow = uow;
        this.tracking = tracking;
        this.tradeLedger = tradeLedger;
        this.lock = lock;
        this.audit = audit;
    }
    async create(dto) {
        const { kind, config } = tracking_constants_1.LINE_TYPES[dto.lineType];
        const lineIds = [...new Set(dto.lineIds)];
        const resolved = await this.tracking.resolve(dto.tracking);
        const wanted = new Map();
        dto.tracking.forEach((t) => {
            const { categoryId, optionId } = resolved.get(this.tracking.key(t));
            wanted.set(categoryId, optionId);
        });
        const logged = [];
        const links = await this.uow.withTransaction(async (trx) => {
            const lines = await (0, chunks_1.inChunks)(lineIds, (run) => trx('ext_lines').where({ kind }).whereIn('id', run));
            const lineById = new Map(lines.map((line) => [Number(line.id), line]));
            const missing = lineIds.find((id) => !lineById.has(id));
            if (missing !== undefined) {
                throw new ServiceError_1.ServiceError(tracking_constants_1.TRACKING_ERRORS.LINE_NOT_FOUND, 'The line was not found.', { lineType: dto.lineType, lineId: missing }, common_1.HttpStatus.NOT_FOUND);
            }
            await this.lockDocuments(config, lines, trx);
            await this.assertOpen(config, lines, trx);
            const current = await this.tracking.ofLines(lineIds, trx);
            for (const lineId of lineIds) {
                logged.push([
                    lineId,
                    await this.audit.record({
                        action: 'edit',
                        subject: kind,
                        subjectId: lineId,
                        before: { tracking: this.assignments(current.get(lineId)) },
                    }, trx),
                ]);
                const kept = (current.get(lineId) ?? []).filter((link) => !wanted.has(link.categoryId));
                await this.tracking.setLineLinks(lineId, [
                    ...kept,
                    ...[...wanted].map(([categoryId, optionId]) => ({
                        categoryId,
                        optionId,
                    })),
                ], trx);
            }
            await this.bringLedgerInStep(config, lines, [...wanted.keys()], trx);
            const after = await this.tracking.ofLines(lineIds, trx);
            return {
                after,
                views: lineIds.flatMap((lineId) => (after.get(lineId) ?? [])
                    .filter((link) => wanted.has(link.categoryId))
                    .map((link) => ({
                    id: link.id,
                    lineId,
                    category: link.category,
                    option: link.option,
                    optionName: link.optionName,
                }))),
            };
        });
        for (const [lineId, auditId] of logged) {
            await this.audit.finish(auditId, {
                tracking: this.assignments(links.after.get(lineId)),
            });
        }
        return links.views;
    }
    assignments(links) {
        return (links ?? []).map(({ category, option }) => ({ category, option }));
    }
    async assertOpen(config, lines, trx) {
        const recordIds = [...new Set(lines.map((line) => Number(line.recordId)))];
        if (recordIds.length === 0)
            return;
        const rows = config
            ? await (0, chunks_1.inChunks)(recordIds, (run) => trx('ext_trade_documents')
                .whereIn('id', run)
                .select('posted_on as on'))
            : await (0, chunks_1.inChunks)(recordIds, (run) => trx('ext_documents')
                .where({ kind: LedgerExt_constants_1.ExtRecordKind.ManualJournal })
                .whereIn('record_id', run)
                .select('transacted_on as on'));
        await this.lock.assertOpen(rows.map((row) => row.on), trx);
    }
    async remove(ids) {
        const linkIds = [...new Set(ids)];
        const logged = [];
        await this.uow.withTransaction(async (trx) => {
            const links = await (0, chunks_1.inChunks)(linkIds, (run) => trx('ext_tracking_links as k')
                .join('ext_lines as l', 'l.id', 'k.line_id')
                .whereIn('k.id', run)
                .select('k.id as linkId', 'k.category_id as categoryId', 'l.id as id', 'l.kind as kind', 'l.record_id as recordId', 'l.entry_id as entryId', 'l.index as index'));
            const found = new Set(links.map((link) => Number(link.linkId)));
            const missing = linkIds.find((id) => !found.has(id));
            if (missing !== undefined) {
                throw new ServiceError_1.ServiceError(tracking_constants_1.TRACKING_ERRORS.LINK_NOT_FOUND, 'The tracking link was not found.', { linkId: missing }, common_1.HttpStatus.NOT_FOUND);
            }
            for (const { kind, config } of Object.values(tracking_constants_1.LINE_TYPES)) {
                const ofKind = links.filter((link) => link.kind === kind);
                if (ofKind.length === 0)
                    continue;
                await this.lockDocuments(config, ofKind, trx);
                await this.assertOpen(config, ofKind, trx);
                const ofLines = [
                    ...new Set(ofKind.map((link) => Number(link.id))),
                ];
                const before = await this.tracking.ofLines(ofLines, trx);
                const removed = new Set(ofKind.map((link) => Number(link.linkId)));
                for (const lineId of ofLines) {
                    const had = before.get(lineId) ?? [];
                    logged.push([
                        await this.audit.record({
                            action: 'edit',
                            subject: kind,
                            subjectId: lineId,
                            before: { tracking: this.assignments(had) },
                        }, trx),
                        {
                            tracking: this.assignments(had.filter((link) => !removed.has(link.id))),
                        },
                    ]);
                }
                await (0, chunks_1.inChunks)(ofKind.map((link) => Number(link.linkId)), (run) => trx('ext_tracking_links')
                    .whereIn('id', run)
                    .delete()
                    .then(() => []));
                if (config) {
                    await this.bringLedgerInStep(config, ofKind, [], trx);
                    continue;
                }
                const categoryIds = [
                    ...new Set(ofKind.map((link) => Number(link.categoryId))),
                ];
                for (const categoryId of categoryIds) {
                    await this.bringLedgerInStep(null, ofKind.filter((link) => Number(link.categoryId) === categoryId), [categoryId], trx);
                }
            }
        });
        for (const [auditId, after] of logged) {
            await this.audit.finish(auditId, after);
        }
    }
    async lockDocuments(config, lines, trx) {
        const table = config ? 'ext_trade_documents' : 'manual_journals';
        const recordIds = [
            ...new Set(lines.map((line) => Number(line.recordId))),
        ].sort((a, b) => a - b);
        for (const id of recordIds) {
            await trx(table).where({ id }).first().forUpdate();
        }
    }
    async bringLedgerInStep(config, lines, categoryIds, trx) {
        if (config) {
            const documentIds = [
                ...new Set(lines.map((line) => Number(line.recordId))),
            ];
            for (const documentId of documentIds) {
                await this.tradeLedger.postDocument(config, documentId, trx);
                await this.tradeLedger.repostPaymentsOf(config, documentId, trx);
            }
            return;
        }
        const links = await this.tracking.ofLines(lines.map((line) => Number(line.id)), trx);
        for (const line of lines) {
            const now = new Map((links.get(Number(line.id)) ?? []).map((link) => [
                link.categoryId,
                link.optionId,
            ]));
            const rows = await trx('accounts_transactions')
                .where({
                referenceType: JOURNAL_REFERENCE,
                referenceId: Number(line.recordId),
                index: Number(line.index),
            })
                .select('id');
            const targets = [
                ...(line.entryId
                    ? [
                        [
                            'manual_journal_entry_tracking_categories',
                            { manualJournalEntryId: Number(line.entryId) },
                        ],
                    ]
                    : []),
                ...rows.map((row) => [
                    'account_transaction_tracking_categories',
                    { accountTransactionId: Number(row.id) },
                ]),
            ];
            for (const [table, owner] of targets) {
                for (const categoryId of categoryIds) {
                    await trx(table)
                        .where({ ...owner, categoryId })
                        .delete();
                    if (now.has(categoryId)) {
                        await trx(table).insert({
                            ...owner,
                            categoryId,
                            optionId: now.get(categoryId),
                            createdAt: trx.fn.now(),
                            updatedAt: trx.fn.now(),
                        });
                    }
                }
            }
        }
    }
};
exports.LedgerTrackingLinksService = LedgerTrackingLinksService;
exports.LedgerTrackingLinksService = LedgerTrackingLinksService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ExtUnitOfWork_service_1.ExtUnitOfWork,
        ExtTracking_service_1.ExtTrackingService,
        TradeLedger_service_1.TradeLedgerService,
        ExtLock_service_1.ExtLockService,
        ExtAudit_service_1.ExtAuditService])
], LedgerTrackingLinksService);
//# sourceMappingURL=LedgerTrackingLinks.service.js.map