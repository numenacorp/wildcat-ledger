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
var SyncStripeSubscriptionService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SyncStripeSubscriptionService = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const Plan_1 = require("../models/Plan");
const PlanSubscription_1 = require("../models/PlanSubscription");
const TenantModel_1 = require("../../System/models/TenantModel");
let SyncStripeSubscriptionService = SyncStripeSubscriptionService_1 = class SyncStripeSubscriptionService {
    constructor(eventEmitter, planModel, planSubscriptionModel, tenantModel) {
        this.eventEmitter = eventEmitter;
        this.planModel = planModel;
        this.planSubscriptionModel = planSubscriptionModel;
        this.tenantModel = tenantModel;
        this.logger = new common_1.Logger(SyncStripeSubscriptionService_1.name);
    }
    async syncFromStripeSubscription(tenantId, subscription) {
        const tenant = await this.tenantModel
            .query()
            .findById(tenantId)
            .throwIfNotFound();
        const plan = await this.resolvePlan(subscription);
        if (!plan) {
            throw new Error(`No local plan is linked to Stripe subscription ${subscription.id}.`);
        }
        const subscriptionItem = subscription.items?.data?.[0];
        const priceId = subscriptionItem?.price?.id;
        const periodStart = subscription
            .current_period_start ??
            subscriptionItem
                ?.current_period_start;
        const periodEnd = subscription
            .current_period_end ??
            subscriptionItem
                ?.current_period_end;
        const previous = await this.planSubscriptionModel
            .query()
            .findOne({ tenantId, slug: 'main' });
        if (previous?.stripeSubscriptionId &&
            previous.stripeSubscriptionId !== subscription.id) {
            const incomingActive = ['active', 'trialing', 'past_due'].includes(subscription.status);
            if (previous.active() || !incomingActive) {
                this.logger.warn(`Ignoring stale Stripe subscription ${subscription.id} for tenant ${tenantId}.`);
                return previous;
            }
        }
        const wasProviderActive = previous
            ? previous.active() &&
                !!(previous.stripeSubscriptionId || previous.lemonSubscriptionId)
            : false;
        const cancelAtPeriodEnd = !!subscription.cancel_at_period_end;
        const isActiveAfter = ['active', 'trialing', 'past_due'].includes(subscription.status);
        const patch = {
            planId: plan.id,
            stripeSubscriptionId: subscription.id,
            stripeStatus: subscription.status,
            stripePriceId: priceId || null,
            cancelAtPeriodEnd,
            startsAt: periodStart ? new Date(periodStart * 1000) : previous?.startsAt,
            endsAt: periodEnd ? new Date(periodEnd * 1000) : previous?.endsAt,
            canceledAt: subscription.status === 'canceled' && subscription.canceled_at
                ? new Date(subscription.canceled_at * 1000)
                : null,
            trialEndsAt: subscription.trial_end
                ? new Date(subscription.trial_end * 1000)
                : null,
        };
        let localSubscription;
        if (!previous) {
            localSubscription = await this.planSubscriptionModel.query().insert({
                tenantId,
                slug: 'main',
                planId: plan.id,
                stripeSubscriptionId: subscription.id,
                stripeStatus: subscription.status,
                stripePriceId: priceId || null,
                cancelAtPeriodEnd,
                startsAt: patch.startsAt,
                endsAt: patch.endsAt,
                canceledAt: patch.canceledAt,
                trialEndsAt: patch.trialEndsAt,
            });
        }
        else {
            localSubscription = await previous.$query().patchAndFetch(patch);
        }
        const customerId = typeof subscription.customer === 'string'
            ? subscription.customer
            : subscription.customer?.id;
        if (customerId && tenant.stripeCustomerId !== customerId) {
            await tenant.$query().patch({ stripeCustomerId: customerId });
        }
        await this.emitSubscriptionEvents({
            previous,
            next: localSubscription,
            wasProviderActive,
            isActiveAfter,
            plan,
        });
        return localSubscription;
    }
    async resolvePlan(subscription) {
        const priceId = subscription.items?.data?.[0]?.price?.id;
        let plan = priceId
            ? await this.planModel.query().findOne({ stripePriceId: priceId })
            : undefined;
        if (!plan) {
            const planSlug = subscription.metadata?.planSlug;
            if (planSlug) {
                plan = await this.planModel.query().findOne({ slug: planSlug });
            }
        }
        return plan;
    }
    async emitSubscriptionEvents({ previous, next, wasProviderActive, isActiveAfter, plan, }) {
        const subscriptionSlug = next.slug || 'main';
        if (!previous || (!wasProviderActive && isActiveAfter)) {
            await this.eventEmitter.emitAsync(events_1.events.subscription.onSubscriptionSubscribed, { subscriptionSlug });
        }
        if (previous && Number(previous.planId) !== Number(plan.id)) {
            await this.eventEmitter.emitAsync(events_1.events.subscription.onSubscriptionPlanChanged, { newPlanSlug: plan.slug, subscriptionSlug });
        }
        if (previous && !previous.cancelAtPeriodEnd && next.cancelAtPeriodEnd) {
            await this.eventEmitter.emitAsync(events_1.events.subscription.onSubscriptionCancelled, { subscriptionSlug });
        }
        if (previous && previous.cancelAtPeriodEnd && !next.cancelAtPeriodEnd) {
            await this.eventEmitter.emitAsync(events_1.events.subscription.onSubscriptionResumed, { subscriptionSlug });
        }
    }
};
exports.SyncStripeSubscriptionService = SyncStripeSubscriptionService;
exports.SyncStripeSubscriptionService = SyncStripeSubscriptionService = SyncStripeSubscriptionService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(Plan_1.Plan.name)),
    __param(2, (0, common_1.Inject)(PlanSubscription_1.PlanSubscription.name)),
    __param(3, (0, common_1.Inject)(TenantModel_1.TenantModel.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2, Object, Object, Object])
], SyncStripeSubscriptionService);
//# sourceMappingURL=SyncStripeSubscription.service.js.map