"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiKeyModel = void 0;
const SystemModel_1 = require("../../System/models/SystemModel");
const objection_1 = require("objection");
class ApiKeyModel extends SystemModel_1.SystemModel {
    get revoked() {
        return !!this.revokedAt;
    }
    static get virtualAttributes() {
        return ['revoked'];
    }
    static get tableName() {
        return 'api_keys';
    }
    get timestamps() {
        return ['createdAt'];
    }
    static get relationMappings() {
        const { SystemUser } = require('../../System/models/SystemUser');
        const { TenantModel } = require('../../System/models/TenantModel');
        return {
            user: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: SystemUser,
                join: {
                    from: 'api_keys.userId',
                    to: 'users.id',
                },
            },
            tenant: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: TenantModel,
                join: {
                    from: 'api_keys.tenantId',
                    to: 'tenants.id',
                },
            },
        };
    }
    static get modifiers() {
        return {
            notRevoked(query) {
                query.whereNull('revokedAt');
            },
        };
    }
}
exports.ApiKeyModel = ApiKeyModel;
//# sourceMappingURL=ApiKey.model.js.map