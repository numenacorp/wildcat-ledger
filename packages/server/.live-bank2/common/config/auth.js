"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
exports.default = (0, config_1.registerAs)('auth', () => ({
    resetPasswordSeconds: parseInt(process.env.RESET_PASSWORD_SECONDS ?? '3600', 10),
}));
//# sourceMappingURL=auth.js.map