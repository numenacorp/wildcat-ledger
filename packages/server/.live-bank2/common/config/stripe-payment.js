"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
exports.default = (0, config_1.registerAs)('stripePayment', () => ({
    secretKey: process.env.STRIPE_PAYMENT_SECRET_KEY,
    publishableKey: process.env.STRIPE_PAYMENT_PUBLISHABLE_KEY,
    clientId: process.env.STRIPE_PAYMENT_CLIENT_ID,
    webhooksSecret: process.env.STRIPE_PAYMENT_WEBHOOKS_SECRET,
    redirectUrl: process.env.STRIPE_PAYMENT_REDIRECT_URL,
}));
//# sourceMappingURL=stripe-payment.js.map