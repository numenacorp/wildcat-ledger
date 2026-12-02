"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthApiKeyPrefixLength = exports.AuthApiKeyPrefix = exports.SendSignupVerificationMailJob = exports.SendSignupVerificationMailQueue = exports.SendResetPasswordMailJob = exports.SendResetPasswordMailQueue = exports.IS_PUBLIC_ROUTE = exports.ERRORS = exports.JWT_AUDIENCE = exports.JWT_ISSUER = void 0;
exports.JWT_ISSUER = 'bigcapital';
exports.JWT_AUDIENCE = 'bigcapital:api';
exports.ERRORS = {
    INVALID_DETAILS: 'INVALID_DETAILS',
    USER_INACTIVE: 'USER_INACTIVE',
    EMAIL_NOT_FOUND: 'EMAIL_NOT_FOUND',
    TOKEN_INVALID: 'TOKEN_INVALID',
    USER_NOT_FOUND: 'USER_NOT_FOUND',
    TOKEN_EXPIRED: 'TOKEN_EXPIRED',
    PHONE_NUMBER_EXISTS: 'PHONE_NUMBER_EXISTS',
    EMAIL_EXISTS: 'EMAIL_EXISTS',
    SIGNUP_RESTRICTED_NOT_ALLOWED: 'SIGNUP_RESTRICTED_NOT_ALLOWED',
    SIGNUP_RESTRICTED: 'SIGNUP_RESTRICTED',
    SIGNUP_CONFIRM_TOKEN_INVALID: 'SIGNUP_CONFIRM_TOKEN_INVALID',
    USER_ALREADY_VERIFIED: 'USER_ALREADY_VERIFIED',
};
exports.IS_PUBLIC_ROUTE = 'isPublic';
exports.SendResetPasswordMailQueue = 'SendResetPasswordMailQueue';
exports.SendResetPasswordMailJob = 'SendResetPasswordMailJob';
exports.SendSignupVerificationMailQueue = 'SendSignupVerificationMailQueue';
exports.SendSignupVerificationMailJob = 'SendSignupVerificationMailJob';
exports.AuthApiKeyPrefix = 'bc_';
exports.AuthApiKeyPrefixLength = 8;
//# sourceMappingURL=Auth.constants.js.map