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
exports.ExternalIdsService = void 0;
exports.hashBody = hashBody;
const crypto_1 = require("crypto");
const common_1 = require("@nestjs/common");
const TenancyDB_constants_1 = require("../../Tenancy/TenancyDB/TenancyDB.constants");
const ServiceError_1 = require("../../Items/ServiceError");
const ExtUnitOfWork_service_1 = require("./ExtUnitOfWork.service");
const dbErrors_1 = require("./dbErrors");
const LedgerExt_constants_1 = require("../LedgerExt.constants");
const TABLE = 'ext_external_ids';
const UNIQUE_INDEX = 'ext_external_ids_live_unique';
function hashBody(body) {
    const ordered = (value) => {
        if (Array.isArray(value))
            return value.map(ordered);
        if (value && typeof value === 'object' && !(value instanceof Date)) {
            return Object.fromEntries(Object.entries(value)
                .filter(([, v]) => v !== undefined)
                .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
                .map(([k, v]) => [k, ordered(v)]));
        }
        return value;
    };
    return (0, crypto_1.createHash)('sha256')
        .update(JSON.stringify(ordered(body)) ?? 'null')
        .digest('hex');
}
let ExternalIdsService = class ExternalIdsService {
    constructor(tenantKnex, uow) {
        this.tenantKnex = tenantKnex;
        this.uow = uow;
    }
    async findRecordId(kind, externalId, trx) {
        const row = await (trx ?? this.tenantKnex())(TABLE)
            .where({ kind, externalId, live: 1 })
            .whereNotNull('recordId')
            .whereNull('deletedAt')
            .first();
        return row ? Number(row.recordId) : null;
    }
    async markDeleted(kind, recordId, trx) {
        await trx(TABLE)
            .where({ kind, recordId, live: 1 })
            .update({ deletedAt: trx.fn.now() });
    }
    async findExternalId(kind, recordId, trx) {
        const row = await (trx ?? this.tenantKnex())(TABLE)
            .where({ kind, recordId, live: 1 })
            .whereNull('deletedAt')
            .first();
        return row ? row.externalId : null;
    }
    async findLastExternalId(kind, recordId, trx) {
        const row = await (trx ?? this.tenantKnex())(TABLE)
            .where({ kind, recordId })
            .orderBy('id', 'desc')
            .first();
        return row ? row.externalId : null;
    }
    async findExternalIds(kind, recordIds, trx) {
        const found = new Map();
        if (recordIds.length === 0)
            return found;
        const rows = await (trx ?? this.tenantKnex())(TABLE)
            .where({ kind, live: 1 })
            .whereNull('deletedAt')
            .whereIn('recordId', recordIds);
        rows.forEach((row) => found.set(Number(row.recordId), row.externalId));
        return found;
    }
    async attach(kind, recordId, externalId, trx) {
        const reservationId = await this.reserve(kind, externalId, null, trx);
        await trx(TABLE).where({ id: reservationId }).update({ recordId });
    }
    async rehash(kind, recordId, body, trx) {
        const row = await trx(TABLE)
            .where({ kind, recordId, live: 1 })
            .whereNull('deletedAt')
            .first();
        if (!row)
            return;
        await trx(TABLE)
            .where({ id: row.id })
            .update({ bodyHash: hashBody(body(row.externalId)) });
    }
    async createOnce(options) {
        const { kind, externalId, create, read, trx } = options;
        if (externalId === undefined || externalId === null) {
            const recordId = await this.uow.withTransaction(create, trx);
            return {
                recordId,
                record: await read(recordId),
                created: true,
                replayed: false,
            };
        }
        this.validate(externalId);
        const bodyHash = options.anyBody ? null : hashBody(options.body ?? null);
        const held = await this.repeat(options, bodyHash, trx);
        if (held)
            return held;
        try {
            const recordId = await this.uow.withTransaction(async (innerTrx) => {
                const reservationId = await this.reserve(kind, externalId, bodyHash, innerTrx);
                const createdId = await create(innerTrx);
                await innerTrx(TABLE)
                    .where({ id: reservationId })
                    .update({ recordId: createdId });
                return createdId;
            }, trx);
            return {
                recordId,
                record: await read(recordId),
                created: true,
                replayed: false,
            };
        }
        catch (error) {
            if (!this.isInUse(error))
                throw error;
            if (trx)
                throw error;
            const winner = await this.repeat(options, bodyHash);
            if (!winner)
                throw error;
            return winner;
        }
    }
    async repeat(options, bodyHash, trx) {
        const { kind, externalId } = options;
        const row = await (trx ?? this.tenantKnex())(TABLE)
            .where({ kind, externalId, live: 1 })
            .whereNotNull('recordId')
            .first();
        if (!row)
            return null;
        const recordId = Number(row.recordId);
        const deleted = row.deletedAt !== null && row.deletedAt !== undefined;
        const described = !deleted && options.describe ? await options.describe(recordId) : {};
        const state = deleted
            ? 'deleted'
            : (described.state ?? 'live');
        const sameBody = options.anyBody || (row.bodyHash !== null && row.bodyHash === bodyHash);
        if (state === 'live' && sameBody) {
            return {
                recordId,
                record: await options.read(recordId),
                created: false,
                replayed: true,
            };
        }
        throw new ServiceError_1.ServiceError(LedgerExt_constants_1.ERRORS.EXTERNAL_ID_IN_USE, state === 'live'
            ? 'A record with this external id already exists, made with a different body. Change it through its update route.'
            : `This external id belongs to a record that has been ${state}. An external id is never used again.`, {
            kind,
            externalId,
            recordId,
            state,
            version: described.version ?? null,
        }, common_1.HttpStatus.CONFLICT);
    }
    async reserve(kind, externalId, bodyHash, trx) {
        this.validate(externalId);
        try {
            const [id] = await trx(TABLE).insert({
                kind,
                externalId,
                bodyHash,
                live: 1,
                createdAt: trx.fn.now(),
            });
            return id;
        }
        catch (error) {
            if ((0, dbErrors_1.isDuplicateKey)(error, UNIQUE_INDEX)) {
                throw new ServiceError_1.ServiceError(LedgerExt_constants_1.ERRORS.EXTERNAL_ID_IN_USE, 'A record with this external id already exists.', { kind, externalId }, common_1.HttpStatus.CONFLICT);
            }
            throw error;
        }
    }
    validate(externalId) {
        if (typeof externalId !== 'string' ||
            externalId.length === 0 ||
            externalId.length > LedgerExt_constants_1.EXTERNAL_ID_MAX_LENGTH) {
            throw new ServiceError_1.ServiceError(LedgerExt_constants_1.ERRORS.EXTERNAL_ID_IN_USE, `The external id must be a string of 1 to ${LedgerExt_constants_1.EXTERNAL_ID_MAX_LENGTH} characters.`);
        }
    }
    isInUse(error) {
        return (error instanceof ServiceError_1.ServiceError &&
            error.errorType === LedgerExt_constants_1.ERRORS.EXTERNAL_ID_IN_USE);
    }
};
exports.ExternalIdsService = ExternalIdsService;
exports.ExternalIdsService = ExternalIdsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [Function, ExtUnitOfWork_service_1.ExtUnitOfWork])
], ExternalIdsService);
//# sourceMappingURL=ExternalIds.service.js.map