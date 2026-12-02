"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlaidItem = void 0;
const Model_1 = require("../../../models/Model");
class PlaidItem extends Model_1.BaseModel {
    static get tableName() {
        return 'plaid_items';
    }
    get timestamps() {
        return [];
    }
    static get relationMappings() {
        return {};
    }
    static get virtualAttributes() {
        return ['isPaused'];
    }
    get isPaused() {
        return !!this.pausedAt;
    }
}
exports.PlaidItem = PlaidItem;
//# sourceMappingURL=PlaidItem.js.map