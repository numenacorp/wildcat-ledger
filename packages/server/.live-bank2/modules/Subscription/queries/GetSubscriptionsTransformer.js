"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetSubscriptionsTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class GetSubscriptionsTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'canceledAtFormatted',
                'endsAtFormatted',
                'startsAtFormatted',
                'trialStartsAtFormatted',
                'trialEndsAtFormatted',
                'statusFormatted',
                'stripeStatus',
                'cancelAtPeriodEnd',
                'planName',
                'planSlug',
                'planDescription',
                'planPrice',
                'planPriceCurrency',
                'planPriceFormatted',
                'planPeriod',
            ];
        };
        this.excludeAttributes = () => {
            return [
                'id',
                'plan',
                'lemonSubscriptionId',
                'stripeSubscriptionId',
                'stripePriceId',
            ];
        };
        this.canceledAtFormatted = (subscription) => {
            return subscription.canceledAt
                ? this.formatDate(subscription.canceledAt)
                : null;
        };
        this.endsAtFormatted = (subscription) => {
            return subscription.endsAt ? this.formatDate(subscription.endsAt) : null;
        };
        this.startsAtFormatted = (subscription) => {
            return subscription.startsAt
                ? this.formatDate(subscription.startsAt)
                : null;
        };
        this.trialStartsAtFormatted = (subscription) => {
            return subscription.trialStartsAt
                ? this.formatDate(subscription.trialStartsAt)
                : null;
        };
        this.trialEndsAtFormatted = (subscription) => {
            return subscription.trialEndsAt
                ? this.formatDate(subscription.trialEndsAt)
                : null;
        };
        this.statusFormatted = (subscription) => {
            const pairs = {
                canceled: 'subscription.status.canceled',
                active: 'subscription.status.active',
                inactive: 'subscription.status.inactive',
                expired: 'subscription.status.expired',
                on_trial: 'subscription.status.on_trial',
                past_due: 'subscription.status.past_due',
            };
            const translationKey = pairs[subscription.status];
            return translationKey ? this.context.i18n.t(translationKey) : '';
        };
    }
    planName(subscription) {
        return subscription.plan?.name;
    }
    planSlug(subscription) {
        return subscription.plan?.slug;
    }
    planDescription(subscription) {
        return subscription.plan?.desc || null;
    }
    planPrice(subscription) {
        return subscription.plan?.price;
    }
    planPriceCurrency(subscription) {
        return subscription.plan?.currency;
    }
    planPriceFormatted(subscription) {
        return this.formatMoney(subscription.plan?.price, {
            currencyCode: subscription.plan?.currency,
            precision: 0,
        });
    }
    planPeriod(subscription) {
        return subscription?.plan?.invoiceInterval;
    }
}
exports.GetSubscriptionsTransformer = GetSubscriptionsTransformer;
//# sourceMappingURL=GetSubscriptionsTransformer.js.map