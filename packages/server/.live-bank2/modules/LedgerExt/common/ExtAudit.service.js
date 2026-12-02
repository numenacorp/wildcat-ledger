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
var ExtAuditService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AUDIT_LIST_MAX_PAGE_SIZE = exports.ExtAuditService = exports.ACTOR_MAX_LENGTH = exports.ACTOR_HEADER = exports.ACTOR_CLS_KEY = void 0;
const common_1 = require("@nestjs/common");
const nestjs_cls_1 = require("nestjs-cls");
const TenancyDB_constants_1 = require("../../Tenancy/TenancyDB/TenancyDB.constants");
const TABLE = 'ext_audit_log';
const BIGCAPITAL_TABLE = 'audit_logs';
exports.ACTOR_CLS_KEY = 'ledgerActor';
exports.ACTOR_HEADER = 'x-ledger-actor';
exports.ACTOR_MAX_LENGTH = 255;
let ExtAuditService = ExtAuditService_1 = class ExtAuditService {
    constructor(tenantKnex, cls) {
        this.tenantKnex = tenantKnex;
        this.cls = cls;
        this.logger = new common_1.Logger(ExtAuditService_1.name);
    }
    async record(entry, trx) {
        const userId = this.cls.get('userId') ?? null;
        const createdAt = new Date().toISOString();
        let auditLogId = null;
        if (entry.index) {
            [auditLogId] = await trx(BIGCAPITAL_TABLE).insert({
                userId,
                action: entry.action,
                subject: entry.subject,
                subjectId: entry.subjectId,
                metadata: JSON.stringify({ number: entry.number ?? null }),
                ip: this.cls.get('ip') ?? null,
                createdAt: trx.fn.now(),
            });
        }
        const [id] = await trx(TABLE).insert({
            action: entry.action,
            subject: entry.subject,
            subjectId: entry.subjectId,
            number: entry.number ?? null,
            actor: this.actor(),
            userId,
            before: this.serialize(entry.before),
            after: null,
            auditLogId,
            createdAt,
        });
        return id;
    }
    async finish(id, after) {
        if (id === null || id === undefined)
            return;
        try {
            await this.tenantKnex()(TABLE)
                .where({ id })
                .update({ after: this.serialize(after) });
        }
        catch (error) {
            this.logger.error(`The audit row ${id} was left without its "after": ${error?.message ?? error}`);
        }
    }
    async list(query) {
        const page = Math.max(1, Number(query.page) || 1);
        const pageSize = Math.min(Math.max(1, Number(query.pageSize) || 50), exports.AUDIT_LIST_MAX_PAGE_SIZE);
        const scope = () => {
            const q = this.tenantKnex()(TABLE);
            if (query.subject)
                q.where({ subject: query.subject });
            if (query.subjectId !== undefined && query.subjectId !== '') {
                q.where({ subjectId: Number(query.subjectId) || 0 });
            }
            if (query.from)
                q.where('createdAt', '>=', query.from);
            if (query.to)
                q.where('createdAt', '<', query.to);
            return q;
        };
        const [{ total }] = await scope().count({ total: '*' });
        const rows = await scope()
            .orderBy([
            { column: 'createdAt', order: 'desc' },
            { column: 'id', order: 'desc' },
        ])
            .limit(pageSize)
            .offset((page - 1) * pageSize);
        return {
            data: rows.map((row) => ({
                id: Number(row.id),
                action: row.action,
                subject: row.subject,
                subjectId: row.subjectId === null ? null : Number(row.subjectId),
                number: row.number ?? null,
                actor: row.actor ?? null,
                before: this.parse(row.before),
                after: this.parse(row.after),
                createdAt: row.createdAt,
            })),
            pagination: { total: Number(total), page, pageSize },
        };
    }
    actor() {
        const actor = this.cls.get(exports.ACTOR_CLS_KEY);
        return typeof actor === 'string' && actor !== '' ? actor : null;
    }
    serialize(value) {
        return value === null || value === undefined ? null : JSON.stringify(value);
    }
    parse(value) {
        if (value === null || value === undefined)
            return null;
        try {
            return JSON.parse(value);
        }
        catch {
            return value;
        }
    }
};
exports.ExtAuditService = ExtAuditService;
exports.ExtAuditService = ExtAuditService = ExtAuditService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [Function, nestjs_cls_1.ClsService])
], ExtAuditService);
exports.AUDIT_LIST_MAX_PAGE_SIZE = 500;
//# sourceMappingURL=ExtAudit.service.js.map