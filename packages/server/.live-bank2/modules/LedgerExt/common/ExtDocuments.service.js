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
exports.ExtDocumentsService = void 0;
const common_1 = require("@nestjs/common");
const TenancyDB_constants_1 = require("../../Tenancy/TenancyDB/TenancyDB.constants");
const TABLE = 'ext_documents';
let ExtDocumentsService = class ExtDocumentsService {
    constructor(tenantKnex) {
        this.tenantKnex = tenantKnex;
    }
    async upsert(kind, recordId, attributes, trx) {
        const existing = await trx(TABLE).where({ kind, recordId }).first();
        if (existing) {
            if (Object.keys(attributes).length === 0)
                return;
            await trx(TABLE)
                .where({ id: existing.id })
                .update({ ...attributes, updatedAt: trx.fn.now() });
            return;
        }
        await trx(TABLE).insert({
            kind,
            recordId,
            ...attributes,
            createdAt: trx.fn.now(),
            updatedAt: trx.fn.now(),
        });
    }
    async get(kind, recordId, trx) {
        const row = await (trx ?? this.tenantKnex())(TABLE)
            .where({ kind, recordId })
            .first();
        return row ? this.toDocument(row) : null;
    }
    async getMany(kind, recordIds, trx) {
        const found = new Map();
        if (recordIds.length === 0)
            return found;
        const rows = await (trx ?? this.tenantKnex())(TABLE)
            .where({ kind })
            .whereIn('recordId', recordIds);
        rows.forEach((row) => found.set(Number(row.recordId), this.toDocument(row)));
        return found;
    }
    async markVoided(kind, recordId, voidedAt, snapshot, trx) {
        await this.upsert(kind, recordId, {}, trx);
        await trx(TABLE)
            .where({ kind, recordId })
            .update({
            voidedAt,
            voidSnapshot: JSON.stringify(snapshot),
            updatedAt: trx.fn.now(),
        });
    }
    async listVoided(kind, trx) {
        const rows = await (trx ?? this.tenantKnex())(TABLE)
            .where({ kind })
            .whereNotNull('voidedAt')
            .orderBy('transactedOn', 'desc');
        return rows.map((row) => this.toDocument(row));
    }
    async remove(kind, recordId, trx) {
        await trx(TABLE).where({ kind, recordId }).delete();
    }
    toDocument(row) {
        return {
            kind: row.kind,
            recordId: Number(row.recordId),
            transactedOn: row.transactedOn ?? null,
            version: Number(row.version ?? 1),
            paymentMethod: row.paymentMethod ?? null,
            reference: row.reference ?? null,
            memo: row.memo ?? null,
            createdBy: row.createdBy ?? null,
            voidedAt: row.voidedAt ?? null,
            voidSnapshot: row.voidSnapshot ? JSON.parse(row.voidSnapshot) : null,
        };
    }
};
exports.ExtDocumentsService = ExtDocumentsService;
exports.ExtDocumentsService = ExtDocumentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [Function])
], ExtDocumentsService);
//# sourceMappingURL=ExtDocuments.service.js.map