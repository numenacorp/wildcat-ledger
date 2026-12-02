"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SystemUser = void 0;
const bcrypt = require("bcrypt");
const Model_1 = require("../../../models/Model");
class SystemUser extends Model_1.BaseModel {
    static get tableName() {
        return 'users';
    }
    static get modifiers() {
        return {
            inviteAccepted(query) {
                query.whereNotNull('invite_accepted_at');
            },
            active(query) {
                query.where('active', true);
            },
        };
    }
    async hashPassword() {
        const salt = await bcrypt.genSalt();
        if (!/^\$2[abxy]?\$\d+\$/.test(this.password)) {
            this.password = await bcrypt.hash(this.password, salt);
        }
    }
    async checkPassword(plainPassword) {
        return await bcrypt.compare(plainPassword, this.password);
    }
}
exports.SystemUser = SystemUser;
//# sourceMappingURL=SystemUser.js.map