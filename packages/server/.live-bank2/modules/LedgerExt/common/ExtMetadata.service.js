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
exports.ExtMetadataService = void 0;
const common_1 = require("@nestjs/common");
const TenancyDB_constants_1 = require("../../Tenancy/TenancyDB/TenancyDB.constants");
const ServiceError_1 = require("../../Items/ServiceError");
const LedgerExt_constants_1 = require("../LedgerExt.constants");
const TABLE = 'ext_metadata';
let ExtMetadataService = class ExtMetadataService {
    constructor(tenantKnex) {
        this.tenantKnex = tenantKnex;
    }
    async set(kind, recordId, metadata, trx) {
        if (metadata === undefined)
            return;
        await trx(TABLE).where({ kind, recordId }).delete();
        if (metadata === null)
            return;
        await trx(TABLE).insert({
            kind,
            recordId,
            data: this.serialize(metadata),
        });
    }
    async get(kind, recordId, trx) {
        const row = await (trx ?? this.tenantKnex())(TABLE)
            .where({ kind, recordId })
            .first();
        return row ? JSON.parse(row.data) : null;
    }
    async getMany(kind, recordIds, trx) {
        const found = new Map();
        if (recordIds.length === 0)
            return found;
        const rows = await (trx ?? this.tenantKnex())(TABLE)
            .where({ kind })
            .whereIn('recordId', recordIds);
        rows.forEach((row) => found.set(Number(row.recordId), JSON.parse(row.data)));
        return found;
    }
    async remove(kind, recordIds, trx) {
        const ids = Array.isArray(recordIds) ? recordIds : [recordIds];
        if (ids.length === 0)
            return;
        await trx(TABLE).where({ kind }).whereIn('recordId', ids).delete();
    }
    serialize(metadata) {
        const isPlainObject = typeof metadata === 'object' &&
            metadata !== null &&
            !Array.isArray(metadata);
        if (!isPlainObject) {
            throw new ServiceError_1.ServiceError(LedgerExt_constants_1.ERRORS.METADATA_NOT_SERIALIZABLE, 'The metadata must be a JSON object.');
        }
        const data = JSON.stringify(metadata);
        if (Buffer.byteLength(data, 'utf8') > LedgerExt_constants_1.METADATA_MAX_BYTES) {
            throw new ServiceError_1.ServiceError(LedgerExt_constants_1.ERRORS.METADATA_NOT_SERIALIZABLE, `The metadata must not exceed ${LedgerExt_constants_1.METADATA_MAX_BYTES} bytes.`);
        }
        return data;
    }
};
exports.ExtMetadataService = ExtMetadataService;
exports.ExtMetadataService = ExtMetadataService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [Function])
], ExtMetadataService);
//# sourceMappingURL=ExtMetadata.service.js.map