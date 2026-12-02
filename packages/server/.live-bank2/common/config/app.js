"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
exports.default = (0, config_1.registerAs)('app', () => ({
    baseUrl: process.env.BASE_URL,
}));
//# sourceMappingURL=app.js.map