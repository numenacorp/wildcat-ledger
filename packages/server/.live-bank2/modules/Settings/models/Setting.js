"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Setting = void 0;
const Model_1 = require("../../../models/Model");
class Setting extends Model_1.BaseModel {
    static get tableName() {
        return 'settings';
    }
    get timestamps() {
        return [];
    }
}
exports.Setting = Setting;
//# sourceMappingURL=Setting.js.map