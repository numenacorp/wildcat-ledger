"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Webhook = void 0;
const Model_1 = require("../../../models/Model");
class Webhook extends Model_1.BaseModel {
    static get tableName() {
        return 'webhooks';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get jsonAttributes() {
        return ['events', 'headers'];
    }
}
exports.Webhook = Webhook;
//# sourceMappingURL=Webhook.model.js.map