"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PasswordReset = void 0;
const SystemModel_1 = require("../../System/models/SystemModel");
class PasswordReset extends SystemModel_1.SystemModel {
    static get tableName() {
        return 'password_resets';
    }
    get timestamps() {
        return ['createdAt'];
    }
}
exports.PasswordReset = PasswordReset;
//# sourceMappingURL=PasswordReset.js.map