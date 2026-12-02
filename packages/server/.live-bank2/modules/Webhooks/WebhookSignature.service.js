"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebhookSignatureService = void 0;
const common_1 = require("@nestjs/common");
const crypto_1 = require("crypto");
let WebhookSignatureService = class WebhookSignatureService {
    generateSignature(payload, secret) {
        const timestamp = Math.floor(Date.now() / 1000);
        const signedPayload = `${timestamp}.${payload}`;
        const signature = (0, crypto_1.createHmac)('sha256', secret)
            .update(signedPayload)
            .digest('hex');
        return `t=${timestamp},v1=${signature}`;
    }
    verifySignature(payload, secret, header) {
        const expected = this.generateSignature(payload, secret);
        return expected === header;
    }
};
exports.WebhookSignatureService = WebhookSignatureService;
exports.WebhookSignatureService = WebhookSignatureService = __decorate([
    (0, common_1.Injectable)()
], WebhookSignatureService);
//# sourceMappingURL=WebhookSignature.service.js.map