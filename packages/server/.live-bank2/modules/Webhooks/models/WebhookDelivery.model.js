"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebhookDelivery = void 0;
const Model_1 = require("../../../models/Model");
class WebhookDelivery extends Model_1.BaseModel {
    static get tableName() {
        return 'webhook_deliveries';
    }
    get timestamps() {
        return ['createdAt'];
    }
    static get jsonAttributes() {
        return ['payload'];
    }
}
exports.WebhookDelivery = WebhookDelivery;
//# sourceMappingURL=WebhookDelivery.model.js.map