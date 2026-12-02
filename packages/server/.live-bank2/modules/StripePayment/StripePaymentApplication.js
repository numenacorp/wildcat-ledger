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
exports.StripePaymentApplication = void 0;
const CreateStripeAccountService_1 = require("./CreateStripeAccountService");
const CreateStripeAccountLink_1 = require("./CreateStripeAccountLink");
const ExchangeStripeOauthToken_1 = require("./ExchangeStripeOauthToken");
const GetStripeAuthorizationLink_1 = require("./GetStripeAuthorizationLink");
const common_1 = require("@nestjs/common");
let StripePaymentApplication = class StripePaymentApplication {
    constructor(createStripeAccountService, createStripeAccountLinkService, exchangeStripeOAuthTokenService, getStripeConnectLinkService) {
        this.createStripeAccountService = createStripeAccountService;
        this.createStripeAccountLinkService = createStripeAccountLinkService;
        this.exchangeStripeOAuthTokenService = exchangeStripeOAuthTokenService;
        this.getStripeConnectLinkService = getStripeConnectLinkService;
    }
    createStripeAccount(createStripeAccountDTO = {}) {
        return this.createStripeAccountService.createStripeAccount(createStripeAccountDTO);
    }
    createAccountLink(stripeAccountId) {
        return this.createStripeAccountLinkService.createAccountLink(stripeAccountId);
    }
    createAccountSession(accountId) {
        return this.createStripeAccountLinkService.createAccountSession(accountId);
    }
    getStripeConnectLink() {
        return this.getStripeConnectLinkService.getStripeAuthLink();
    }
    exchangeStripeOAuthToken(authorizationCode) {
        return this.exchangeStripeOAuthTokenService.excahngeStripeOAuthToken(authorizationCode);
    }
};
exports.StripePaymentApplication = StripePaymentApplication;
exports.StripePaymentApplication = StripePaymentApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreateStripeAccountService_1.CreateStripeAccountService,
        CreateStripeAccountLink_1.CreateStripeAccountLinkService,
        ExchangeStripeOauthToken_1.ExchangeStripeOAuthTokenService,
        GetStripeAuthorizationLink_1.GetStripeAuthorizationLinkService])
], StripePaymentApplication);
//# sourceMappingURL=StripePaymentApplication.js.map