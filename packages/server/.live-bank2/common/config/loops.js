"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
exports.default = (0, config_1.registerAs)('loops', () => ({
    apiKey: process.env.LOOPS_API_KEY,
}));
//# sourceMappingURL=loops.js.map