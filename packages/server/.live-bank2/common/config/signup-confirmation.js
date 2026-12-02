"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
const parse_boolean_1 = require("../../utils/parse-boolean");
exports.default = (0, config_1.registerAs)('signupConfirmation', () => ({
    enabled: (0, parse_boolean_1.parseBoolean)(process.env.SIGNUP_EMAIL_CONFIRMATION, false),
}));
//# sourceMappingURL=signup-confirmation.js.map