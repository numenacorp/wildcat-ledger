"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
exports.default = (0, config_1.registerAs)('bankfeed', () => ({
    enabled: process.env.BANK_FEED_ENABLED === 'true' ||
        process.env.BANK_FEED_ENABLED === 'yes',
}));
//# sourceMappingURL=bankfeed.js.map