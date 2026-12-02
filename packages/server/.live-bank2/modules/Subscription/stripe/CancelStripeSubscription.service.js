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
exports.CancelStripeSubscriptionService = void 0;
const common_1 = require("@nestjs/common");
const PlanSubscription_1 = require("../models/PlanSubscription");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
const ServiceError_1 = require("../../Items/ServiceError");
const types_1 = require("../types");
const StripeBillingService_1 = require("./StripeBillingService");
const SyncStripeSubscription_service_1 = require("./SyncStripeSubscription.service");
let CancelStripeSubscriptionService = class CancelStripeSubscriptionService {
    constructor(stripeBilling, syncService, tenancyContext, planSubscriptionModel) {
        this.stripeBilling = stripeBilling;
        this.syncService = syncService;
        this.tenancyContext = tenancyContext;
        this.planSubscriptionModel = planSubscriptionModel;
    }
    async execute() {
        this.stripeBilling.assertBillingAvailable();
        const tenant = await this.tenancyContext.getTenant();
        const subscription = await this.planSubscriptionModel
            .query()
            .findOne({ tenantId: tenant.id, slug: 'main' });
        if (!subscription?.stripeSubscriptionId) {
            throw new ServiceError_1.ServiceError(types_1.ERRORS.STRIPE_SUBSCRIPTION_NOT_FOUND, 'This organization has no Stripe subscription.');
        }
        if (subscription.cancelAtPeriodEnd) {
            throw new ServiceError_1.ServiceError(types_1.ERRORS.SUBSCRIPTION_ALREADY_CANCELED, 'The subscription is already scheduled for cancellation.');
        }
        const updated = await this.stripeBilling.stripe.subscriptions.update(subscription.stripeSubscriptionId, { cancel_at_period_end: true });
        await this.syncService.syncFromStripeSubscription(tenant.id, updated);
    }
};
exports.CancelStripeSubscriptionService = CancelStripeSubscriptionService;
exports.CancelStripeSubscriptionService = CancelStripeSubscriptionService = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(PlanSubscription_1.PlanSubscription.name)),
    __metadata("design:paramtypes", [StripeBillingService_1.StripeBillingService,
        SyncStripeSubscription_service_1.SyncStripeSubscriptionService,
        TenancyContext_service_1.TenancyContext, Object])
], CancelStripeSubscriptionService);
//# sourceMappingURL=CancelStripeSubscription.service.js.map