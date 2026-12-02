"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MatchedBankTransaction = void 0;
const Model_1 = require("../../../models/Model");
class MatchedBankTransaction extends Model_1.BaseModel {
    static get tableName() {
        return 'matched_bank_transactions';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get virtualAttributes() {
        return [];
    }
    static get relationMappings() {
        return {};
    }
}
exports.MatchedBankTransaction = MatchedBankTransaction;
//# sourceMappingURL=MatchedBankTransaction.js.map