"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StripeWebhookEvent = void 0;
const objection_1 = require("objection");
const SystemModel_1 = require("../../System/models/SystemModel");
class StripeWebhookEvent extends (0, objection_1.mixin)(SystemModel_1.SystemModel) {
    static get tableName() {
        return 'stripe_webhook_events';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
}
exports.StripeWebhookEvent = StripeWebhookEvent;
//# sourceMappingURL=StripeWebhookEvent.js.map