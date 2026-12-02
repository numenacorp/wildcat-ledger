"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserInvite = void 0;
const moment = require("moment");
const Model_1 = require("../../../models/Model");
class UserInvite extends Model_1.BaseModel {
    static get tableName() {
        return 'user_invites';
    }
    get timestamps() {
        return ['createdAt'];
    }
    static get modifiers() {
        return {
            notExpired(query) {
                const comp = moment().subtract(24, 'hours').toMySqlDateTime();
                query.where('created_at', '>=', comp);
            },
        };
    }
    $beforeInsert() {
        this.createdAt = new Date();
    }
}
exports.UserInvite = UserInvite;
//# sourceMappingURL=InviteUser.model.js.map