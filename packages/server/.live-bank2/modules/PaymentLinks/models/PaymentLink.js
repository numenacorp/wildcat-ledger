"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentLink = void 0;
const SystemModel_1 = require("../../System/models/SystemModel");
class PaymentLink extends SystemModel_1.SystemModel {
    static get tableName() {
        return 'payment_links';
    }
    static get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
}
exports.PaymentLink = PaymentLink;
//# sourceMappingURL=PaymentLink.js.map