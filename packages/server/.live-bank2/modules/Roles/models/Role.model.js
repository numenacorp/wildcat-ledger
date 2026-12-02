"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Role = void 0;
const objection_1 = require("objection");
const TenantBaseModel_1 = require("../../System/models/TenantBaseModel");
class Role extends TenantBaseModel_1.TenantBaseModel {
    static get tableName() {
        return 'roles';
    }
    get timestamps() {
        return [];
    }
    static get relationMappings() {
        const { RolePermission } = require('./RolePermission.model');
        return {
            permissions: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: RolePermission,
                join: {
                    from: 'roles.id',
                    to: 'role_permissions.roleId',
                },
            },
        };
    }
}
exports.Role = Role;
//# sourceMappingURL=Role.model.js.map