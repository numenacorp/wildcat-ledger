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
exports.ExchangeStripeOAuthTokenService = void 0;
const StripePaymentService_1 = require("./StripePaymentService");
const common_1 = require("@nestjs/common");
const UnitOfWork_service_1 = require("../Tenancy/TenancyDB/UnitOfWork.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const PaymentIntegration_model_1 = require("./models/PaymentIntegration.model");
const events_1 = require("../../common/events/events");
let ExchangeStripeOAuthTokenService = class ExchangeStripeOAuthTokenService {
    constructor(stripePaymentService, eventPublisher, uow, paymentIntegrationModel) {
        this.stripePaymentService = stripePaymentService;
        this.eventPublisher = eventPublisher;
        this.uow = uow;
        this.paymentIntegrationModel = paymentIntegrationModel;
    }
    async excahngeStripeOAuthToken(authorizationCode) {
        const stripe = this.stripePaymentService.stripe;
        const response = await stripe.oauth.token({
            grant_type: 'authorization_code',
            code: authorizationCode,
        });
        const stripeUserId = response.stripe_user_id;
        const account = await stripe.accounts.retrieve(stripeUserId, {
            expand: ['business_profile'],
        });
        const companyName = account.business_profile?.name || 'Unknown name';
        const paymentEnabled = account.charges_enabled;
        const payoutEnabled = account.payouts_enabled;
        return this.uow.withTransaction(async (trx) => {
            const paymentIntegration = await this.paymentIntegrationModel()
                .query(trx)
                .insert({
                name: companyName,
                service: 'Stripe',
                accountId: stripeUserId,
                paymentEnabled,
                payoutEnabled,
            });
            await this.eventPublisher.emitAsync(events_1.events.stripeIntegration.onOAuthCodeGranted, {
                paymentIntegrationId: paymentIntegration.id,
                trx,
            });
        });
    }
};
exports.ExchangeStripeOAuthTokenService = ExchangeStripeOAuthTokenService;
exports.ExchangeStripeOAuthTokenService = ExchangeStripeOAuthTokenService = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(PaymentIntegration_model_1.PaymentIntegration.name)),
    __metadata("design:paramtypes", [StripePaymentService_1.StripePaymentService,
        event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork, Function])
], ExchangeStripeOAuthTokenService);
//# sourceMappingURL=ExchangeStripeOauthToken.js.map