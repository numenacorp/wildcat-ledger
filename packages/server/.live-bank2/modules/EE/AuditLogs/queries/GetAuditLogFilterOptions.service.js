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
exports.GetAuditLogFilterOptionsService = void 0;
const common_1 = require("@nestjs/common");
const nestjs_i18n_1 = require("nestjs-i18n");
const AuditLog_model_1 = require("../models/AuditLog.model");
let GetAuditLogFilterOptionsService = class GetAuditLogFilterOptionsService {
    constructor(auditLogModel, i18n) {
        this.auditLogModel = auditLogModel;
        this.i18n = i18n;
    }
    async getFilterOptions() {
        const subjectRows = await this.auditLogModel()
            .query()
            .select('subject')
            .groupBy('subject')
            .orderBy('subject', 'asc');
        const actionRows = await this.auditLogModel()
            .query()
            .select('action')
            .groupBy('action')
            .orderBy('action', 'asc');
        return {
            subjects: subjectRows
                .map((r) => r.subject)
                .filter(Boolean)
                .map((key) => ({
                key,
                label: this.i18n.t(`audit_log.subject.${key}`),
            })),
            actions: actionRows
                .map((r) => r.action)
                .filter(Boolean)
                .map((key) => ({ key, label: this.i18n.t(`audit_log.action.${key}`) })),
        };
    }
};
exports.GetAuditLogFilterOptionsService = GetAuditLogFilterOptionsService;
exports.GetAuditLogFilterOptionsService = GetAuditLogFilterOptionsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(AuditLog_model_1.AuditLog.name)),
    __metadata("design:paramtypes", [Function, nestjs_i18n_1.I18nService])
], GetAuditLogFilterOptionsService);
//# sourceMappingURL=GetAuditLogFilterOptions.service.js.map