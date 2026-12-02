"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TenantUser = void 0;
const objection_1 = require("objection");
const TenantBaseModel_1 = require("../../../System/models/TenantBaseModel");
class TenantUser extends TenantBaseModel_1.TenantBaseModel {
    static get tableName() {
        return 'users';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get virtualAttributes() {
        return ['isInviteAccepted', 'fullName'];
    }
    get isInviteAccepted() {
        return !!this.inviteAcceptedAt;
    }
    get fullName() {
        return `${this.firstName} ${this.lastName}`.trim();
    }
    static get relationMappings() {
        const { Role } = require('../../../Roles/models/Role.model');
        return {
            role: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Role,
                join: {
                    from: 'users.roleId',
                    to: 'roles.id',
                },
            },
        };
    }
}
exports.TenantUser = TenantUser;
//# sourceMappingURL=TenantUser.model.js.map