"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
exports.default = (0, config_1.registerAs)('signup', () => ({
    disabled: process.env.SIGNUP_DISABLED === 'true',
    allowedDomains: process.env.SIGNUP_ALLOWED_DOMAINS
        ? process.env.SIGNUP_ALLOWED_DOMAINS.split(',')
        : [],
    allowedEmails: process.env.SIGNUP_ALLOWED_EMAILS
        ? process.env.SIGNUP_ALLOWED_EMAILS.split(',')
        : [],
    emailConfirmation: process.env.SIGNUP_EMAIL_CONFIRMATION === 'true',
}));
//# sourceMappingURL=signup.js.map