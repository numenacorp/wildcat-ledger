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
exports.SubscriptionAccessService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
const PlanSubscription_1 = require("../models/PlanSubscription");
const types_1 = require("../types");
const SubscriptionFeatures_1 = require("../SubscriptionFeatures");
let SubscriptionAccessService = class SubscriptionAccessService {
    constructor(configService, tenancyContext, planSubscriptionModel) {
        this.configService = configService;
        this.tenancyContext = tenancyContext;
        this.planSubscriptionModel = planSubscriptionModel;
    }
    isCloud() {
        return this.configService.get('cloud.hostedOnCloud') === true;
    }
    async assertCanWrite() {
        if (!this.isCloud())
            return;
        const tenant = await this.getTenantSafe();
        if (!tenant)
            return;
        const subscription = await this.getMainSubscription(tenant.id);
        if (subscription?.active()) {
            const hasBillingProvider = !!(subscription.stripeSubscriptionId || subscription.lemonSubscriptionId);
            if (hasBillingProvider || subscription.onTrial()) {
                return;
            }
        }
        throw this.buildSubscriptionError(subscription);
    }
    async assertFeatureAccess(feature, options = {}, isWrite = true) {
        if (!this.isCloud()) {
            if (options.allowSelfHosted !== false)
                return;
            throw this.buildFeatureError(feature, options);
        }
        const tenant = await this.getTenantSafe();
        if (!tenant)
            return;
        const subscription = await this.getMainSubscription(tenant.id);
        if (!subscription?.active()) {
            if (options.allowInactive)
                return;
            if (!isWrite)
                return;
            throw this.buildSubscriptionError(subscription);
        }
        if (subscription.onTrial()) {
            if (options.allowTrial !== false)
                return;
            throw this.buildFeatureError(feature, options);
        }
        const plan = subscription.plan;
        const familySlug = plan?.familySlug || plan?.slug;
        if ((0, SubscriptionFeatures_1.isGoPlanFamily)(familySlug) && options.allowGoPlan !== false) {
            return;
        }
        if (plan &&
            options.allowPlans?.some((slug) => slug === plan.slug || slug === plan.familySlug)) {
            return;
        }
        if ((0, SubscriptionFeatures_1.planFamilyAllowsFeature)(familySlug, feature)) {
            return;
        }
        throw this.buildFeatureError(feature, options);
    }
    async getTenantSafe() {
        try {
            return await this.tenancyContext.getTenant();
        }
        catch {
            return undefined;
        }
    }
    async getMainSubscription(tenantId) {
        return (await this.planSubscriptionModel
            .query()
            .findOne({ tenantId, slug: 'main' })
            .withGraphFetched('plan'));
    }
    buildSubscriptionError(subscription) {
        const trialExpired = subscription?.trialExpired() === true;
        const message = trialExpired
            ? 'Your free trial has ended. Subscribe to Go to keep making changes.'
            : 'Organization subscription is inactive.';
        return new common_1.BadRequestException({
            statusCode: 400,
            message,
            errors: [
                {
                    type: trialExpired
                        ? types_1.ERRORS.TRIAL_EXPIRED
                        : types_1.ERRORS.SUBSCRIPTION_INACTIVE,
                    message,
                },
            ],
        });
    }
    buildFeatureError(feature, options) {
        const label = feature.replace(/_/g, ' ');
        const message = options.errorMessage ||
            `The ${label} feature is not included in your current plan.`;
        return new common_1.BadRequestException({
            statusCode: 400,
            message,
            errors: [
                {
                    type: options.errorType || types_1.ERRORS.FEATURE_NOT_AVAILABLE,
                    message,
                    payload: { feature },
                },
            ],
        });
    }
};
exports.SubscriptionAccessService = SubscriptionAccessService;
exports.SubscriptionAccessService = SubscriptionAccessService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(PlanSubscription_1.PlanSubscription.name)),
    __metadata("design:paramtypes", [config_1.ConfigService,
        TenancyContext_service_1.TenancyContext, Object])
], SubscriptionAccessService);
//# sourceMappingURL=SubscriptionAccess.service.js.map