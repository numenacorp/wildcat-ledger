"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SystemPlaidItem = void 0;
const Model_1 = require("../../../models/Model");
const objection_1 = require("objection");
class SystemPlaidItem extends Model_1.BaseModel {
    static get tableName() {
        return 'plaid_items';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get virtualAttributes() {
        return [];
    }
    static get relationMappings() {
        const { TenantModel } = require('../../System/models/TenantModel');
        return {
            tenant: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: TenantModel,
                join: {
                    from: 'users.tenantId',
                    to: 'tenants.id',
                },
            },
        };
    }
}
exports.SystemPlaidItem = SystemPlaidItem;
//# sourceMappingURL=SystemPlaidItem.js.map