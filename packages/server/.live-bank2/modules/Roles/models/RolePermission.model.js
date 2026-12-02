"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RolePermission = void 0;
const objection_1 = require("objection");
const TenantBaseModel_1 = require("../../System/models/TenantBaseModel");
class RolePermission extends TenantBaseModel_1.TenantBaseModel {
    static get tableName() {
        return 'role_permissions';
    }
    get timestamps() {
        return [];
    }
    static get relationMappings() {
        const { Role } = require('./Role.model');
        return {
            role: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Role,
                join: {
                    from: 'role_permissions.roleId',
                    to: 'roles.id',
                },
            },
        };
    }
}
exports.RolePermission = RolePermission;
//# sourceMappingURL=RolePermission.model.js.map