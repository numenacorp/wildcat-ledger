"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildUrlWithQuery = exports.getApiKeyPrefix = exports.hashApiKey = exports.getAuthApiKey = exports.hashPassword = void 0;
const bcrypt = require("bcrypt");
const crypto_1 = require("crypto");
const Auth_constants_1 = require("./Auth.constants");
const hashPassword = (password) => new Promise((resolve) => {
    bcrypt.genSalt(10, (error, salt) => {
        bcrypt.hash(password, salt, (err, hash) => {
            resolve(hash);
        });
    });
});
exports.hashPassword = hashPassword;
const getAuthApiKey = (authorization) => {
    const apiKey = authorization.toLowerCase().replace('bearer ', '').trim();
    return apiKey.startsWith(Auth_constants_1.AuthApiKeyPrefix) ? apiKey : '';
};
exports.getAuthApiKey = getAuthApiKey;
const hashApiKey = (apiKey) => {
    return (0, crypto_1.createHash)('sha256').update(apiKey).digest('hex');
};
exports.hashApiKey = hashApiKey;
const getApiKeyPrefix = (apiKey) => {
    return apiKey.substring(0, Auth_constants_1.AuthApiKeyPrefixLength);
};
exports.getApiKeyPrefix = getApiKeyPrefix;
const buildUrlWithQuery = (baseUrl, params) => {
    const isAbsolute = /^https?:\/\//i.test(baseUrl);
    const url = new URL(baseUrl, 'http://localhost');
    Object.entries(params).forEach(([key, value]) => {
        if (value === undefined || value === null || value === '')
            return;
        url.searchParams.set(key, String(value));
    });
    return isAbsolute
        ? url.toString()
        : `${url.pathname}${url.search}${url.hash}`;
};
exports.buildUrlWithQuery = buildUrlWithQuery;
//# sourceMappingURL=Auth.utils.js.map