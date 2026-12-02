"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isStripeBillingConfigured = void 0;
const config_1 = require("@nestjs/config");
const isStripeBillingConfigured = () => Boolean(process.env.STRIPE_BILLING_SECRET_KEY?.trim() &&
    process.env.STRIPE_BILLING_WEBHOOK_SECRET?.trim());
exports.isStripeBillingConfigured = isStripeBillingConfigured;
exports.default = (0, config_1.registerAs)('stripeBilling', () => ({
    secretKey: process.env.STRIPE_BILLING_SECRET_KEY,
    webhookSecret: process.env.STRIPE_BILLING_WEBHOOK_SECRET,
    portalConfigurationId: process.env.STRIPE_BILLING_PORTAL_CONFIGURATION_ID || '',
    successUrl: process.env.STRIPE_BILLING_SUCCESS_URL,
    cancelUrl: process.env.STRIPE_BILLING_CANCEL_URL,
}));
//# sourceMappingURL=stripe-billing.js.map