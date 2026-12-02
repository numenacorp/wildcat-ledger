"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
exports.default = (0, config_1.registerAs)('openExchange', () => ({
    appId: process.env.OPEN_EXCHANGE_RATE_APP_ID,
}));
//# sourceMappingURL=open-exchange.js.map