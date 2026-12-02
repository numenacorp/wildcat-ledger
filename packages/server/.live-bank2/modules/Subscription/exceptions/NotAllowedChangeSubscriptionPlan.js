"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotAllowedChangeSubscriptionPlan = void 0;
class NotAllowedChangeSubscriptionPlan extends Error {
    constructor(message = 'Not allowed to change subscription plan.') {
        super(message);
        this.name = 'NotAllowedChangeSubscriptionPlan';
    }
}
exports.NotAllowedChangeSubscriptionPlan = NotAllowedChangeSubscriptionPlan;
//# sourceMappingURL=NotAllowedChangeSubscriptionPlan.js.map