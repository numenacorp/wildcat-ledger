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
exports.ExtLinesService = void 0;
const common_1 = require("@nestjs/common");
const TenancyDB_constants_1 = require("../../Tenancy/TenancyDB/TenancyDB.constants");
const chunks_1 = require("./chunks");
const TABLE = 'ext_lines';
let ExtLinesService = class ExtLinesService {
    constructor(tenantKnex) {
        this.tenantKnex = tenantKnex;
    }
    async replace(kind, recordId, lines, trx) {
        const existing = await this.list(kind, recordId, trx);
        const existingIds = new Set(existing.map((line) => line.id));
        const keptIds = new Set();
        for (let index = 0; index < lines.length; index += 1) {
            const line = lines[index];
            const attributes = {
                entryId: line.entryId ?? null,
                index: index + 1,
                externalId: line.externalId ?? null,
                description: line.description ?? null,
                accountId: line.accountId ?? null,
                item: line.item ?? null,
                rate: line.rate ?? null,
                quantity: line.quantity ?? null,
                amount: line.amount ?? null,
            };
            if (line.id !== undefined && existingIds.has(line.id)) {
                await trx(TABLE).where({ id: line.id }).update(attributes);
                keptIds.add(line.id);
            }
            else {
                const [id] = await trx(TABLE).insert({ kind, recordId, ...attributes });
                keptIds.add(id);
            }
        }
        const removedIds = existing
            .map((line) => line.id)
            .filter((id) => !keptIds.has(id));
        if (removedIds.length > 0) {
            await trx(TABLE).whereIn('id', removedIds).delete();
        }
        return this.list(kind, recordId, trx);
    }
    async list(kind, recordId, trx) {
        const rows = await (trx ?? this.tenantKnex())(TABLE)
            .where({ kind, recordId })
            .orderBy('index', 'asc');
        return rows.map((row) => this.toLine(row));
    }
    async listMany(kind, recordIds, trx) {
        const found = new Map();
        if (recordIds.length === 0)
            return found;
        const rows = await (0, chunks_1.inChunks)(recordIds, (run) => (trx ?? this.tenantKnex())(TABLE)
            .where({ kind })
            .whereIn('recordId', run)
            .orderBy('index', 'asc'));
        rows.forEach((row) => {
            const line = this.toLine(row);
            found.set(line.recordId, [...(found.get(line.recordId) ?? []), line]);
        });
        return found;
    }
    async remove(kind, recordId, trx) {
        await trx(TABLE).where({ kind, recordId }).delete();
    }
    toLine(row) {
        return {
            id: Number(row.id),
            kind: row.kind,
            recordId: Number(row.recordId),
            entryId: row.entryId === null ? null : Number(row.entryId),
            index: Number(row.index),
            externalId: row.externalId ?? null,
            description: row.description ?? null,
            accountId: row.accountId === null ? null : Number(row.accountId),
            item: row.item ?? null,
            rate: row.rate ?? null,
            quantity: row.quantity ?? null,
            amount: row.amount === null ? null : String(row.amount),
        };
    }
};
exports.ExtLinesService = ExtLinesService;
exports.ExtLinesService = ExtLinesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [Function])
], ExtLinesService);
//# sourceMappingURL=ExtLines.service.js.map