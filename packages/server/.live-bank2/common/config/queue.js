"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
exports.default = (0, config_1.registerAs)('queue', () => ({
    host: process.env.QUEUE_HOST || 'localhost',
    port: parseInt(process.env.QUEUE_PORT, 10) || 6379,
    prefix: process.env.QUEUE_PREFIX || 'bull',
}));
//# sourceMappingURL=queue.js.map