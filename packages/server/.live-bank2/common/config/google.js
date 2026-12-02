"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
exports.default = (0, config_1.registerAs)('google', () => {
    const clientId = process.env.GOOGLE_CLIENT_ID;
    const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
    return {
        enabled: Boolean(clientId && clientSecret),
        clientId,
        clientSecret,
        callbackUrl: process.env.GOOGLE_CALLBACK_URL ??
            'http://localhost:3000/api/auth/google/callback',
        successRedirectUrl: process.env.GOOGLE_AUTH_SUCCESS_REDIRECT_URL ??
            'http://localhost:4000/auth/google/callback',
        failureRedirectUrl: process.env.GOOGLE_AUTH_FAILURE_REDIRECT_URL ??
            'http://localhost:4000/auth/login',
    };
});
//# sourceMappingURL=google.js.map