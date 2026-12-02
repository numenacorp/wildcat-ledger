"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ensureStripeProductAndPrice = ensureStripeProductAndPrice;
const toCents = (price) => Math.round(Number(price) * 100);
async function ensureStripeProductAndPrice(stripe, plan) {
    const amount = toCents(plan.price);
    const currency = (plan.currency || 'USD').toLowerCase();
    const interval = (plan.invoiceInterval || 'month');
    const intervalCount = Number(plan.invoicePeriod) || 1;
    const familySlug = plan.familySlug || plan.slug;
    let productId = plan.stripeProductId;
    if (!productId && plan.stripePriceId) {
        try {
            const existingPrice = await stripe.prices.retrieve(plan.stripePriceId);
            productId =
                typeof existingPrice.product === 'string'
                    ? existingPrice.product
                    : existingPrice.product.id;
        }
        catch {
        }
    }
    if (!productId) {
        const product = await stripe.products.create({
            name: plan.name,
            description: plan.desc || undefined,
            metadata: {
                family_slug: familySlug,
                plan_slug: plan.slug,
            },
        }, { idempotencyKey: `bigcapital-product-${familySlug}` });
        productId = product.id;
    }
    if (plan.stripePriceId) {
        try {
            const existing = await stripe.prices.retrieve(plan.stripePriceId);
            if (existing.active &&
                existing.unit_amount === amount &&
                existing.currency === currency &&
                existing.recurring?.interval === interval &&
                (existing.recurring?.interval_count || 1) === intervalCount) {
                return { productId, priceId: existing.id };
            }
        }
        catch {
        }
    }
    const lookupKey = `bigcapital_${plan.slug}_${amount}`;
    const existingPrices = await stripe.prices.list({
        lookup_keys: [lookupKey],
        active: true,
        limit: 1,
    });
    let price = existingPrices.data[0];
    if (price &&
        (typeof price.product === 'string' ? price.product : price.product.id) !==
            productId) {
        price = undefined;
    }
    if (!price) {
        price = await stripe.prices.create({
            product: productId,
            unit_amount: amount,
            currency,
            recurring: { interval, interval_count: intervalCount },
            metadata: {
                family_slug: familySlug,
                plan_slug: plan.slug,
            },
            lookup_key: lookupKey,
        }, { idempotencyKey: `bigcapital-price-${plan.slug}-${amount}` });
    }
    return { productId, priceId: price.id };
}
//# sourceMappingURL=plan-sync.util.js.map