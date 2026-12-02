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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlaidWebhookVerificationService = void 0;
const crypto_1 = require("crypto");
const common_1 = require("@nestjs/common");
const jose_1 = require("jose");
const LRUCache = require("lru-cache");
const Plaid_module_1 = require("../Plaid/Plaid.module");
const ALLOWED_ALG = 'ES256';
const MAX_TOKEN_AGE = '5m';
const KEY_CACHE_MAX = 100;
const KEY_CACHE_TTL_MS = 24 * 60 * 60 * 1000;
let PlaidWebhookVerificationService = class PlaidWebhookVerificationService {
    constructor(plaidClient) {
        this.plaidClient = plaidClient;
        this.keyCache = new LRUCache({
            max: KEY_CACHE_MAX,
            maxAge: KEY_CACHE_TTL_MS,
        });
    }
    async verifyWebhook(rawBody, verificationHeader) {
        if (!rawBody || rawBody.length === 0) {
            throw new Error('Plaid webhook raw body missing');
        }
        if (!verificationHeader) {
            throw new Error('Plaid-Verification header missing');
        }
        const header = (0, jose_1.decodeProtectedHeader)(verificationHeader);
        if (header.alg !== ALLOWED_ALG) {
            throw new Error(`Unexpected webhook JWT alg: ${header.alg}`);
        }
        if (!header.kid) {
            throw new Error('Webhook JWT missing kid header');
        }
        const key = await this.getVerificationKey(header.kid);
        const { payload } = await (0, jose_1.jwtVerify)(verificationHeader, key, {
            algorithms: [ALLOWED_ALG],
            maxTokenAge: MAX_TOKEN_AGE,
        });
        const expectedHash = payload['request_body_sha256'];
        if (typeof expectedHash !== 'string') {
            throw new Error('Webhook JWT missing request_body_sha256 claim');
        }
        const actualHash = (0, crypto_1.createHash)('sha256').update(rawBody).digest('hex');
        if (!this.constantTimeEquals(actualHash, expectedHash)) {
            throw new Error('Webhook body hash mismatch');
        }
    }
    async getVerificationKey(kid) {
        const cached = this.keyCache.get(kid);
        if (cached)
            return cached;
        const response = await this.plaidClient.webhookVerificationKeyGet({
            key_id: kid,
        });
        const plaidKey = response.data.key;
        if (plaidKey.expired_at !== null &&
            plaidKey.expired_at !== undefined &&
            plaidKey.expired_at * 1000 < Date.now()) {
            throw new Error(`Plaid verification key ${kid} is expired`);
        }
        const jwk = {
            kty: plaidKey.kty,
            crv: plaidKey.crv,
            x: plaidKey.x,
            y: plaidKey.y,
            alg: plaidKey.alg,
            use: plaidKey.use,
            kid: plaidKey.kid,
        };
        const imported = await (0, jose_1.importJWK)(jwk, ALLOWED_ALG);
        this.keyCache.set(kid, imported);
        return imported;
    }
    constantTimeEquals(a, b) {
        if (a.length !== b.length)
            return false;
        return (0, crypto_1.timingSafeEqual)(Buffer.from(a, 'utf8'), Buffer.from(b, 'utf8'));
    }
};
exports.PlaidWebhookVerificationService = PlaidWebhookVerificationService;
exports.PlaidWebhookVerificationService = PlaidWebhookVerificationService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Plaid_module_1.PLAID_CLIENT)),
    __metadata("design:paramtypes", [Function])
], PlaidWebhookVerificationService);
//# sourceMappingURL=PlaidWebhookVerification.service.js.map