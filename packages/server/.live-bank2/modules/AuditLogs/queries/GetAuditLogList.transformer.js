"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetAuditLogListTransformer = void 0;
const moment = require("moment");
const Transformer_1 = require("../../Transformer/Transformer");
const GetAuditLogList_transformer_utils_1 = require("./GetAuditLogList.transformer.utils");
class GetAuditLogListTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.excludeAttributes = () => {
            return ['*'];
        };
        this.includeAttributes = () => {
            return [
                'id',
                'userId',
                'userName',
                'userEmail',
                'action',
                'subject',
                'subjectId',
                'metadata',
                'summary',
                'ip',
                'createdAt',
                'createdAtFormatted',
            ];
        };
        this.userName = (item) => {
            if (!item.tenantUser)
                return null;
            const u = item.tenantUser;
            const firstName = u.firstName || u.first_name || '';
            const lastName = u.lastName || u.last_name || '';
            const fullName = u.fullName || u.full_name || '';
            const name = fullName || `${firstName} ${lastName}`.trim();
            return name || null;
        };
        this.userEmail = (item) => {
            if (!item.tenantUser)
                return null;
            const u = item.tenantUser;
            const email = u.email || u.emailAddress || u.email_address || '';
            return email || null;
        };
        this.action = (item) => {
            return (0, GetAuditLogList_transformer_utils_1.formatAction)(item.action, this.context.i18n.t.bind(this.context.i18n));
        };
        this.subject = (item) => {
            return (0, GetAuditLogList_transformer_utils_1.formatSubject)(item.subject, this.context.i18n.t.bind(this.context.i18n));
        };
        this.summary = (item) => {
            return (0, GetAuditLogList_transformer_utils_1.formatMetadataSummary)(item.metadata, item.subject, this.context.i18n.t.bind(this.context.i18n), item.action);
        };
        this.createdAt = (item) => {
            const raw = item.createdAt;
            if (typeof raw === 'string')
                return raw;
            return raw?.toISOString?.() ?? String(raw);
        };
        this.createdAtFormatted = (item) => {
            const createdAtStr = this.createdAt(item);
            return moment(createdAtStr).format('YYYY-MM-DD HH:mm:ss');
        };
    }
}
exports.GetAuditLogListTransformer = GetAuditLogListTransformer;
//# sourceMappingURL=GetAuditLogList.transformer.js.map