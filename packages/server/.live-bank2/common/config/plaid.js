"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
exports.default = (0, config_1.registerAs)('plaid', () => ({
    env: process.env.PLAID_ENV || 'sandbox',
    simulatedDir: process.env.SIMULATED_BANK_DIR,
    clientId: process.env.PLAID_CLIENT_ID,
    secret: process.env.PLAID_SECRET,
    linkWebhook: process.env.PLAID_LINK_WEBHOOK,
    clientName: process.env.PLAID_CLIENT_NAME || 'Bigcapital',
}));
//# sourceMappingURL=plaid.js.map