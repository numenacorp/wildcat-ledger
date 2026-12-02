"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
const stripe_billing_1 = require("./stripe-billing");
const parseTrialDays = (value) => {
    const days = parseInt(value ?? '15', 10);
    return Number.isFinite(days) && days > 0 ? days : 15;
};
exports.default = (0, config_1.registerAs)('cloud', () => ({
    hostedOnCloud: (0, stripe_billing_1.isStripeBillingConfigured)(),
    freeTrialDays: parseTrialDays(process.env.FREE_TRIAL_DAYS),
}));
//# sourceMappingURL=cloud.js.map