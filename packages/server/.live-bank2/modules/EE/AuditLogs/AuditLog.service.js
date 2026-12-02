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
exports.AuditLogService = void 0;
const common_1 = require("@nestjs/common");
const nestjs_cls_1 = require("nestjs-cls");
const moment = require("moment");
require("../../../utils/moment-mysql");
const AuditLog_model_1 = require("./models/AuditLog.model");
const TenancyDB_constants_1 = require("../../Tenancy/TenancyDB/TenancyDB.constants");
const METADATA_JSON_MAX = 8000;
let AuditLogService = class AuditLogService {
    constructor(cls, auditLogModel, tenantKnex) {
        this.cls = cls;
        this.auditLogModel = auditLogModel;
        this.tenantKnex = tenantKnex;
    }
    async record(params) {
        const userId = this.cls.get('userId') ?? null;
        const ip = this.cls.get('ip') ?? null;
        const executor = params.trx && !params.trx.isCompleted() ? params.trx : this.tenantKnex();
        const metadata = this.normalizeMetadata(params.metadata);
        await this.auditLogModel()
            .query(executor)
            .insert({
            userId,
            action: params.action,
            subject: params.subject,
            subjectId: this.normalizeSubjectId(params.subjectId),
            metadata,
            ip,
            createdAt: moment().toMySqlDateTime(),
        });
    }
    normalizeSubjectId(subjectId) {
        if (subjectId == null || subjectId === '')
            return null;
        const value = Number(subjectId);
        return Number.isInteger(value) ? value : null;
    }
    normalizeMetadata(metadata) {
        if (metadata == null)
            return null;
        try {
            const s = JSON.stringify(metadata);
            if (s.length <= METADATA_JSON_MAX)
                return metadata;
            return {
                _truncated: true,
                summary: s.slice(0, METADATA_JSON_MAX),
            };
        }
        catch {
            return { _error: 'metadata_not_serializable' };
        }
    }
};
exports.AuditLogService = AuditLogService;
exports.AuditLogService = AuditLogService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(AuditLog_model_1.AuditLog.name)),
    __param(2, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [nestjs_cls_1.ClsService, Function, Function])
], AuditLogService);
//# sourceMappingURL=AuditLog.service.js.map