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
exports.ChangeStripeSubscriptionService = void 0;
const common_1 = require("@nestjs/common");
const Plan_1 = require("../models/Plan");
const PlanSubscription_1 = require("../models/PlanSubscription");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
const ServiceError_1 = require("../../Items/ServiceError");
const types_1 = require("../types");
const StripeBillingService_1 = require("./StripeBillingService");
const StripePlanSyncService_1 = require("./StripePlanSyncService");
const SyncStripeSubscription_service_1 = require("./SyncStripeSubscription.service");
let ChangeStripeSubscriptionService = class ChangeStripeSubscriptionService {
    constructor(stripeBilling, stripePlanSync, syncService, tenancyContext, planModel, planSubscriptionModel) {
        this.stripeBilling = stripeBilling;
        this.stripePlanSync = stripePlanSync;
        this.syncService = syncService;
        this.tenancyContext = tenancyContext;
        this.planModel = planModel;
        this.planSubscriptionModel = planSubscriptionModel;
    }
    async execute(planSlug) {
        this.stripeBilling.assertBillingAvailable();
        const tenant = await this.tenancyContext.getTenant();
        const subscription = await this.planSubscriptionModel
            .query()
            .findOne({ tenantId: tenant.id, slug: 'main' });
        if (!subscription?.stripeSubscriptionId) {
            throw new ServiceError_1.ServiceError(types_1.ERRORS.STRIPE_SUBSCRIPTION_NOT_FOUND, 'This organization has no Stripe subscription.');
        }
        const plan = await this.planModel
            .query()
            .findOne({ slug: planSlug, active: true })
            .throwIfNotFound();
        if (Number(subscription.planId) === Number(plan.id)) {
            throw new ServiceError_1.ServiceError('SUBSCRIPTION_PLAN_ALREADY_ACTIVE', 'The organization is already subscribed to this plan.');
        }
        const syncedPlan = await this.stripePlanSync.ensurePlanSynced(plan);
        const stripeSubscription = await this.stripeBilling.stripe.subscriptions.retrieve(subscription.stripeSubscriptionId);
        const subscriptionItem = stripeSubscription.items.data[0];
        if (!subscriptionItem) {
            throw new ServiceError_1.ServiceError(types_1.ERRORS.STRIPE_SUBSCRIPTION_NOT_FOUND, 'The Stripe subscription has no items.');
        }
        const updated = await this.stripeBilling.stripe.subscriptions.update(subscription.stripeSubscriptionId, {
            items: [{ id: subscriptionItem.id, price: syncedPlan.stripePriceId }],
            proration_behavior: 'create_prorations',
            metadata: {
                ...stripeSubscription.metadata,
                planSlug: syncedPlan.slug,
            },
        });
        await this.syncService.syncFromStripeSubscription(tenant.id, updated);
    }
};
exports.ChangeStripeSubscriptionService = ChangeStripeSubscriptionService;
exports.ChangeStripeSubscriptionService = ChangeStripeSubscriptionService = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, common_1.Inject)(Plan_1.Plan.name)),
    __param(5, (0, common_1.Inject)(PlanSubscription_1.PlanSubscription.name)),
    __metadata("design:paramtypes", [StripeBillingService_1.StripeBillingService,
        StripePlanSyncService_1.StripePlanSyncService,
        SyncStripeSubscription_service_1.SyncStripeSubscriptionService,
        TenancyContext_service_1.TenancyContext, Object, Object])
], ChangeStripeSubscriptionService);
//# sourceMappingURL=ChangeStripeSubscription.service.js.map