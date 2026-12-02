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
exports.GetAuditLogsService = void 0;
const common_1 = require("@nestjs/common");
const moment = require("moment");
const AuditLog_model_1 = require("../models/AuditLog.model");
const TransformerInjectable_service_1 = require("../../../Transformer/TransformerInjectable.service");
const GetAuditLogList_transformer_1 = require("../../../AuditLogs/queries/GetAuditLogList.transformer");
let GetAuditLogsService = class GetAuditLogsService {
    constructor(auditLogModel, transformer) {
        this.auditLogModel = auditLogModel;
        this.transformer = transformer;
    }
    async getAuditLogs(query) {
        const page = query.page ?? 1;
        const pageSize = query.pageSize ?? 20;
        const pageIndex = Math.max(0, page - 1);
        let q = this.auditLogModel()
            .query()
            .withGraphFetched('tenantUser')
            .orderBy('createdAt', 'desc');
        if (query.subject?.length) {
            q = q.whereIn('subject', query.subject);
        }
        if (query.action?.length) {
            q = q.whereIn('action', query.action);
        }
        if (query.userId != null) {
            q = q.where('userId', query.userId);
        }
        if (query.from) {
            const from = moment(query.from)
                .startOf('day')
                .format('YYYY-MM-DD HH:mm:ss');
            q = q.where('createdAt', '>=', from);
        }
        if (query.to) {
            const to = moment(query.to).endOf('day').format('YYYY-MM-DD HH:mm:ss');
            q = q.where('createdAt', '<=', to);
        }
        const result = await q.page(pageIndex, pageSize);
        const data = (await this.transformer.transform(result.results, new GetAuditLogList_transformer_1.GetAuditLogListTransformer()));
        return {
            data,
            pagination: {
                total: result.total,
                page,
                pageSize,
            },
        };
    }
};
exports.GetAuditLogsService = GetAuditLogsService;
exports.GetAuditLogsService = GetAuditLogsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(AuditLog_model_1.AuditLog.name)),
    __metadata("design:paramtypes", [Function, TransformerInjectable_service_1.TransformerInjectable])
], GetAuditLogsService);
//# sourceMappingURL=GetAuditLogs.service.js.map