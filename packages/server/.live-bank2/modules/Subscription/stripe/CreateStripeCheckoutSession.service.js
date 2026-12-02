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
exports.CreateStripeCheckoutSessionService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const Plan_1 = require("../models/Plan");
const PlanSubscription_1 = require("../models/PlanSubscription");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
const ServiceError_1 = require("../../Items/ServiceError");
const types_1 = require("../types");
const StripeBillingService_1 = require("./StripeBillingService");
const StripePlanSyncService_1 = require("./StripePlanSyncService");
let CreateStripeCheckoutSessionService = class CreateStripeCheckoutSessionService {
    constructor(stripeBilling, stripePlanSync, tenancyContext, configService, planModel, planSubscriptionModel) {
        this.stripeBilling = stripeBilling;
        this.stripePlanSync = stripePlanSync;
        this.tenancyContext = tenancyContext;
        this.configService = configService;
        this.planModel = planModel;
        this.planSubscriptionModel = planSubscriptionModel;
    }
    async execute(planSlug) {
        this.stripeBilling.assertBillingAvailable();
        const tenant = await this.tenancyContext.getTenant(true);
        const user = await this.tenancyContext.getSystemUser();
        const plan = await this.planModel
            .query()
            .findOne({ slug: planSlug, active: true })
            .throwIfNotFound();
        const existingSubscription = await this.planSubscriptionModel
            .query()
            .findOne({ tenantId: tenant.id, slug: 'main' });
        if (existingSubscription?.active() &&
            (existingSubscription.stripeSubscriptionId ||
                existingSubscription.lemonSubscriptionId)) {
            throw new ServiceError_1.ServiceError(types_1.ERRORS.SUBSCRIPTION_ALREADY_ACTIVE, 'This organization already has an active subscription.');
        }
        const syncedPlan = await this.stripePlanSync.ensurePlanSynced(plan);
        const customer = await this.stripeBilling.getOrCreateCustomer(tenant, user);
        const baseUrl = this.configService.get('app.baseUrl');
        if (!baseUrl) {
            throw new ServiceError_1.ServiceError(types_1.ERRORS.BASE_URL_NOT_CONFIGURED, 'The application base URL is not configured. Set BASE_URL.');
        }
        const successUrl = this.configService.get('stripeBilling.successUrl') ||
            `${baseUrl}/preferences/billing?checkout=success&session_id={CHECKOUT_SESSION_ID}`;
        const cancelUrl = this.configService.get('stripeBilling.cancelUrl') ||
            `${baseUrl}/preferences/billing?checkout=cancel`;
        const metadata = {
            tenantId: String(tenant.id),
            organizationId: tenant.organizationId,
            planSlug: syncedPlan.slug,
            userId: String(user.id),
        };
        const session = await this.stripeBilling.stripe.checkout.sessions.create({
            mode: 'subscription',
            customer: customer.id,
            client_reference_id: String(tenant.id),
            line_items: [{ price: syncedPlan.stripePriceId, quantity: 1 }],
            success_url: successUrl,
            cancel_url: cancelUrl,
            metadata,
            subscription_data: { metadata },
            allow_promotion_codes: true,
            billing_address_collection: 'auto',
            customer_update: { address: 'auto', name: 'auto' },
        });
        if (!session.url) {
            throw new ServiceError_1.ServiceError(types_1.ERRORS.STRIPE_CHECKOUT_SESSION_FAILED, 'Unable to create the Stripe checkout session.');
        }
        return { url: session.url, sessionId: session.id };
    }
};
exports.CreateStripeCheckoutSessionService = CreateStripeCheckoutSessionService;
exports.CreateStripeCheckoutSessionService = CreateStripeCheckoutSessionService = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, common_1.Inject)(Plan_1.Plan.name)),
    __param(5, (0, common_1.Inject)(PlanSubscription_1.PlanSubscription.name)),
    __metadata("design:paramtypes", [StripeBillingService_1.StripeBillingService,
        StripePlanSyncService_1.StripePlanSyncService,
        TenancyContext_service_1.TenancyContext,
        config_1.ConfigService, Object, Object])
], CreateStripeCheckoutSessionService);
//# sourceMappingURL=CreateStripeCheckoutSession.service.js.map