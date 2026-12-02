"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserTenant = void 0;
const objection_1 = require("objection");
const Model_1 = require("../../../models/Model");
class UserTenant extends Model_1.BaseModel {
    static get tableName() {
        return 'user_tenants';
    }
    static get relationMappings() {
        const { SystemUser } = require('./SystemUser');
        const { TenantModel } = require('./TenantModel');
        return {
            user: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: SystemUser,
                join: { from: 'user_tenants.userId', to: 'users.id' },
            },
            tenant: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: TenantModel,
                join: { from: 'user_tenants.tenantId', to: 'tenants.id' },
            },
        };
    }
}
exports.UserTenant = UserTenant;
//# sourceMappingURL=UserTenant.model.js.map