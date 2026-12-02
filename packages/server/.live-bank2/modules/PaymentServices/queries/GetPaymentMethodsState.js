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
exports.GetPaymentMethodsStateService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const GetStripeAuthorizationLink_1 = require("../../StripePayment/GetStripeAuthorizationLink");
const PaymentIntegration_model_1 = require("../models/PaymentIntegration.model");
let GetPaymentMethodsStateService = class GetPaymentMethodsStateService {
    constructor(getStripeAuthorizationLinkService, configService, paymentIntegrationModel) {
        this.getStripeAuthorizationLinkService = getStripeAuthorizationLinkService;
        this.configService = configService;
        this.paymentIntegrationModel = paymentIntegrationModel;
    }
    async getPaymentMethodsState() {
        const stripePayment = await this.paymentIntegrationModel()
            .query()
            .orderBy('createdAt', 'ASC')
            .findOne({
            service: 'Stripe',
        });
        const isStripeAccountCreated = !!stripePayment;
        const isStripePaymentEnabled = stripePayment?.paymentEnabled;
        const isStripePayoutEnabled = stripePayment?.payoutEnabled;
        const isStripeEnabled = stripePayment?.fullEnabled;
        const stripePaymentMethodId = stripePayment?.id || null;
        const stripeAccountId = stripePayment?.accountId || null;
        const stripePublishableKey = this.configService.get('stripePayment.publishableKey');
        const stripeCurrencies = ['USD', 'EUR'];
        const stripeRedirectUrl = 'https://your-stripe-redirect-url.com';
        const isStripeServerConfigured = this.isStripePaymentConfigured();
        const stripeAuthLink = this.getStripeAuthorizationLinkService.getStripeAuthLink();
        const paymentMethodPOJO = {
            stripe: {
                isStripeAccountCreated,
                isStripePaymentEnabled,
                isStripePayoutEnabled,
                isStripeEnabled,
                isStripeServerConfigured,
                stripeAccountId,
                stripePaymentMethodId,
                stripePublishableKey,
                stripeCurrencies,
                stripeAuthLink,
                stripeRedirectUrl,
            },
        };
        return paymentMethodPOJO;
    }
    isStripePaymentConfigured() {
        return (this.configService.get('stripePayment.secretKey') &&
            this.configService.get('stripePayment.publishableKey') &&
            this.configService.get('stripePayment.webhooksSecret'));
    }
};
exports.GetPaymentMethodsStateService = GetPaymentMethodsStateService;
exports.GetPaymentMethodsStateService = GetPaymentMethodsStateService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(PaymentIntegration_model_1.PaymentIntegration.name)),
    __metadata("design:paramtypes", [GetStripeAuthorizationLink_1.GetStripeAuthorizationLinkService,
        config_1.ConfigService, Function])
], GetPaymentMethodsStateService);
//# sourceMappingURL=GetPaymentMethodsState.js.map