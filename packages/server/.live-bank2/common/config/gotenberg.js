"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
exports.default = (0, config_1.registerAs)('gotenberg', () => ({
    url: process.env.GOTENBERG_URL,
    docsUrl: process.env.GOTENBERG_DOCS_URL,
}));
//# sourceMappingURL=gotenberg.js.map