"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoogleOAuthStateStore = exports.GOOGLE_OAUTH_STATE_TTL_MS = exports.GOOGLE_OAUTH_STATE_COOKIE = void 0;
const crypto = require("crypto");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
exports.GOOGLE_OAUTH_STATE_COOKIE = 'bc_google_oauth_state';
exports.GOOGLE_OAUTH_STATE_TTL_MS = 10 * 60 * 1000;
let GoogleOAuthStateStore = class GoogleOAuthStateStore {
    constructor(configService) {
        this.configService = configService;
    }
    store(req, _meta, callback) {
        const nonce = crypto.randomBytes(24).toString('hex');
        const issuedAt = String(Date.now());
        const payload = `${nonce}.${issuedAt}`;
        const state = `${payload}.${this.sign(payload)}`;
        req.res?.cookie?.(exports.GOOGLE_OAUTH_STATE_COOKIE, state, {
            httpOnly: true,
            sameSite: 'lax',
            secure: this.isSecureRequest(req),
            maxAge: exports.GOOGLE_OAUTH_STATE_TTL_MS,
            path: '/api/auth/google',
        });
        callback(null, state);
    }
    verify(req, state, _meta, callback) {
        try {
            const [nonce, issuedAt, signature] = String(state ?? '').split('.');
            const cookieState = this.readCookie(req, exports.GOOGLE_OAUTH_STATE_COOKIE);
            if (!nonce || !issuedAt || !signature || cookieState !== state) {
                return callback(null, false);
            }
            const expected = this.sign(`${nonce}.${issuedAt}`);
            if (!this.safeCompare(signature, expected)) {
                return callback(null, false);
            }
            if (Date.now() - Number(issuedAt) > exports.GOOGLE_OAUTH_STATE_TTL_MS) {
                return callback(null, false);
            }
            req.res?.clearCookie?.(exports.GOOGLE_OAUTH_STATE_COOKIE, {
                path: '/api/auth/google',
            });
            return callback(null, true);
        }
        catch (_error) {
            return callback(null, false);
        }
    }
    sign(payload) {
        const secret = this.configService.get('jwt.secret') ?? '';
        return crypto.createHmac('sha256', secret).update(payload).digest('hex');
    }
    safeCompare(left, right) {
        const leftBuffer = Buffer.from(left);
        const rightBuffer = Buffer.from(right);
        if (leftBuffer.length !== rightBuffer.length) {
            return false;
        }
        return crypto.timingSafeEqual(leftBuffer, rightBuffer);
    }
    readCookie(req, name) {
        const header = req?.headers?.cookie;
        if (!header)
            return undefined;
        for (const part of header.split(';')) {
            const separatorIndex = part.indexOf('=');
            if (separatorIndex === -1)
                continue;
            const key = part.slice(0, separatorIndex).trim();
            if (key === name) {
                return decodeURIComponent(part.slice(separatorIndex + 1).trim());
            }
        }
        return undefined;
    }
    isSecureRequest(req) {
        if (req?.secure)
            return true;
        const forwardedProto = req?.headers?.['x-forwarded-proto'];
        return forwardedProto === 'https' || forwardedProto === 'https,http';
    }
};
exports.GoogleOAuthStateStore = GoogleOAuthStateStore;
exports.GoogleOAuthStateStore = GoogleOAuthStateStore = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], GoogleOAuthStateStore);
//# sourceMappingURL=GoogleOAuthState.store.js.map