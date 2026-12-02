"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Currency = void 0;
const TenantBaseModel_1 = require("../../System/models/TenantBaseModel");
class Currency extends TenantBaseModel_1.TenantBaseModel {
    static get tableName() {
        return 'currencies';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get resourceable() {
        return true;
    }
}
exports.Currency = Currency;
//# sourceMappingURL=Currency.model.js.map