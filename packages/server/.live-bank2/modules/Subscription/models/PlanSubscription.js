"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlanSubscription = void 0;
const objection_1 = require("objection");
const moment = require("moment");
const SubscriptionPeriod_1 = require("../SubscriptionPeriod");
const SystemModel_1 = require("../../System/models/SystemModel");
const SubscriptionPlan_1 = require("../../../interfaces/SubscriptionPlan");
class PlanSubscription extends (0, objection_1.mixin)(SystemModel_1.SystemModel) {
    static get tableName() {
        return 'subscription_plan_subscriptions';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get virtualAttributes() {
        return [
            'active',
            'inactive',
            'ended',
            'canceled',
            'onTrial',
            'status',
            'isPaymentFailed',
            'isPaymentSucceed',
        ];
    }
    static get modifiers() {
        return {
            activeSubscriptions(builder) {
                const dateFormat = 'YYYY-MM-DD HH:mm:ss';
                const now = moment().format(dateFormat);
                builder.where('ends_at', '>', now);
                builder.where('trial_ends_at', '>', now);
            },
            inactiveSubscriptions(builder) {
                builder.modify('endedTrial');
                builder.modify('endedPeriod');
            },
            subscriptionBySlug(builder, subscriptionSlug) {
                builder.where('slug', subscriptionSlug);
            },
            endedTrial(builder) {
                const dateFormat = 'YYYY-MM-DD HH:mm:ss';
                const endDate = moment().format(dateFormat);
                builder.where('ends_at', '<=', endDate);
            },
            endedPeriod(builder) {
                const dateFormat = 'YYYY-MM-DD HH:mm:ss';
                const endDate = moment().format(dateFormat);
                builder.where('trial_ends_at', '<=', endDate);
            },
            failedPayment(builder) {
                builder.where('payment_status', SubscriptionPlan_1.SubscriptionPaymentStatus.Failed);
            },
            succeedPayment(builder) {
                builder.where('payment_status', SubscriptionPlan_1.SubscriptionPaymentStatus.Succeed);
            },
        };
    }
    static get relationMappings() {
        const { TenantModel } = require('../../System/models/TenantModel');
        const { Plan } = require('./Plan');
        return {
            tenant: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: TenantModel,
                join: {
                    from: 'subscription_plan_subscriptions.tenantId',
                    to: 'tenants.id',
                },
            },
            plan: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Plan,
                join: {
                    from: 'subscription_plan_subscriptions.planId',
                    to: 'subscription_plans.id',
                },
            },
        };
    }
    active() {
        if (this.stripeStatus) {
            return ['active', 'trialing', 'past_due'].includes(this.stripeStatus);
        }
        const hasBillingProvider = !!(this.stripeSubscriptionId || this.lemonSubscriptionId);
        if (this.trialEndsAt && !hasBillingProvider) {
            return this.onTrial() && !this.canceled();
        }
        return this.onTrial() ? !this.canceled() : !this.ended();
    }
    inactive() {
        return !this.active();
    }
    ended() {
        return this.endsAt ? moment().isAfter(this.endsAt) : false;
    }
    started() {
        return this.startsAt ? moment().isAfter(this.startsAt) : false;
    }
    onTrial() {
        return this.trialEndsAt ? moment().isBefore(this.trialEndsAt) : false;
    }
    trialExpired() {
        const hasBillingProvider = !!(this.stripeSubscriptionId || this.lemonSubscriptionId);
        return !!this.trialEndsAt && !hasBillingProvider && !this.onTrial();
    }
    canceled() {
        if (this.stripeStatus) {
            return this.stripeStatus === 'canceled';
        }
        return !!this.canceledAt;
    }
    status() {
        if (this.stripeStatus) {
            if (this.stripeStatus === 'trialing')
                return 'on_trial';
            if (this.stripeStatus === 'active')
                return 'active';
            if (this.stripeStatus === 'past_due' || this.stripeStatus === 'unpaid') {
                return 'past_due';
            }
            if (this.stripeStatus === 'canceled')
                return 'canceled';
            return 'inactive';
        }
        return this.canceled()
            ? 'canceled'
            : this.onTrial()
                ? 'on_trial'
                : this.active()
                    ? 'active'
                    : 'inactive';
    }
    static setNewPeriod(invoiceInterval, invoicePeriod, start) {
        const period = new SubscriptionPeriod_1.SubscriptionPeriod(invoiceInterval, invoicePeriod, start);
        const startsAt = period.getStartDate();
        const endsAt = period.getEndDate();
        return { startsAt, endsAt };
    }
    renew(invoiceInterval, invoicePeriod) {
        const { startsAt, endsAt } = PlanSubscription.setNewPeriod(invoiceInterval, invoicePeriod);
        return this.$query().update({ startsAt, endsAt });
    }
    isPaymentFailed() {
        return this.paymentStatus === SubscriptionPlan_1.SubscriptionPaymentStatus.Failed;
    }
    isPaymentSucceed() {
        return this.paymentStatus === SubscriptionPlan_1.SubscriptionPaymentStatus.Succeed;
    }
}
exports.PlanSubscription = PlanSubscription;
//# sourceMappingURL=PlanSubscription.js.map