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
exports.PlaidLinkTokenService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const Plaid_module_1 = require("../../Plaid/Plaid.module");
const plaid_1 = require("plaid");
let PlaidLinkTokenService = class PlaidLinkTokenService {
    constructor(configService, plaidClient) {
        this.configService = configService;
        this.plaidClient = plaidClient;
    }
    async getLinkToken() {
        const accessToken = null;
        const linkTokenParams = {
            user: {
                client_user_id: 'uniqueId' + 1,
            },
            client_name: this.configService.get('plaid.clientName'),
            products: [plaid_1.Products.Transactions],
            country_codes: [plaid_1.CountryCode.Us],
            language: 'en',
            webhook: this.configService.get('plaid.linkWebhook'),
            access_token: accessToken,
        };
        const createResponse = await this.plaidClient.linkTokenCreate(linkTokenParams);
        return createResponse.data;
    }
};
exports.PlaidLinkTokenService = PlaidLinkTokenService;
exports.PlaidLinkTokenService = PlaidLinkTokenService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(Plaid_module_1.PLAID_CLIENT)),
    __metadata("design:paramtypes", [config_1.ConfigService,
        plaid_1.PlaidApi])
], PlaidLinkTokenService);
//# sourceMappingURL=GetPlaidLinkToken.service.js.map