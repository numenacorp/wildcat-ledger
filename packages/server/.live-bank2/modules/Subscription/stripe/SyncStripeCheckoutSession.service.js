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
exports.SyncStripeCheckoutSessionService = void 0;
const common_1 = require("@nestjs/common");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
const ServiceError_1 = require("../../Items/ServiceError");
const types_1 = require("../types");
const StripeBillingService_1 = require("./StripeBillingService");
const SyncStripeSubscription_service_1 = require("./SyncStripeSubscription.service");
let SyncStripeCheckoutSessionService = class SyncStripeCheckoutSessionService {
    constructor(stripeBilling, syncService, tenancyContext) {
        this.stripeBilling = stripeBilling;
        this.syncService = syncService;
        this.tenancyContext = tenancyContext;
    }
    async execute(sessionId) {
        this.stripeBilling.assertBillingAvailable();
        const tenant = await this.tenancyContext.getTenant();
        const session = await this.stripeBilling.stripe.checkout.sessions.retrieve(sessionId, { expand: ['subscription'] });
        const sessionTenantId = Number(session.metadata?.tenantId || session.client_reference_id);
        if (sessionTenantId !== Number(tenant.id)) {
            throw new ServiceError_1.ServiceError(types_1.ERRORS.STRIPE_SESSION_NOT_FOUND, 'The checkout session does not belong to this organization.');
        }
        if (!session.subscription)
            return;
        const subscription = await this.stripeBilling.stripe.subscriptions.retrieve(typeof session.subscription === 'string'
            ? session.subscription
            : session.subscription.id);
        await this.syncService.syncFromStripeSubscription(tenant.id, subscription);
    }
};
exports.SyncStripeCheckoutSessionService = SyncStripeCheckoutSessionService;
exports.SyncStripeCheckoutSessionService = SyncStripeCheckoutSessionService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [StripeBillingService_1.StripeBillingService,
        SyncStripeSubscription_service_1.SyncStripeSubscriptionService,
        TenancyContext_service_1.TenancyContext])
], SyncStripeCheckoutSessionService);
//# sourceMappingURL=SyncStripeCheckoutSession.service.js.map