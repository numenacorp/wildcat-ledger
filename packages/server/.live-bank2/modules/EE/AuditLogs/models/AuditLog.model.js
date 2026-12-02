"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuditLog = void 0;
const objection_1 = require("objection");
const TenantBaseModel_1 = require("../../../System/models/TenantBaseModel");
const TenantUser_model_1 = require("../../../Tenancy/TenancyModels/models/TenantUser.model");
class AuditLog extends TenantBaseModel_1.TenantBaseModel {
    static get tableName() {
        return 'audit_logs';
    }
    static get jsonAttributes() {
        return ['metadata'];
    }
    get timestamps() {
        return [];
    }
    static get relationMappings() {
        return {
            tenantUser: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: TenantUser_model_1.TenantUser,
                join: {
                    from: 'audit_logs.userId',
                    to: 'users.systemUserId',
                },
            },
        };
    }
    static get jsonSchema() {
        return {
            type: 'object',
            required: ['action', 'subject'],
            properties: {
                id: { type: 'integer' },
                userId: { type: ['integer', 'null'] },
                action: { type: 'string', maxLength: 64 },
                subject: { type: 'string', maxLength: 64 },
                subjectId: { type: ['integer', 'null'] },
                metadata: { type: ['object', 'null'] },
                ip: { type: ['string', 'null'], maxLength: 64 },
                createdAt: { type: 'string' },
            },
        };
    }
}
exports.AuditLog = AuditLog;
//# sourceMappingURL=AuditLog.model.js.map