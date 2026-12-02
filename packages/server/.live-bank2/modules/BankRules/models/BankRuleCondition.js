"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankRuleCondition = void 0;
const Model_1 = require("../../../models/Model");
class BankRuleCondition extends Model_1.BaseModel {
    static get tableName() {
        return 'bank_rule_conditions';
    }
    get timestamps() {
        return [];
    }
    static get virtualAttributes() {
        return [];
    }
}
exports.BankRuleCondition = BankRuleCondition;
//# sourceMappingURL=BankRuleCondition.js.map