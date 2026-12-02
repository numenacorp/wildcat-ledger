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
var StripeBillingWebhooksService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.StripeBillingWebhooksService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const SubscriptionPlan_1 = require("../../../interfaces/SubscriptionPlan");
const PlanSubscription_1 = require("../models/PlanSubscription");
const StripeWebhookEvent_1 = require("../models/StripeWebhookEvent");
const TenantModel_1 = require("../../System/models/TenantModel");
const StripeBillingService_1 = require("./StripeBillingService");
const SyncStripeSubscription_service_1 = require("./SyncStripeSubscription.service");
let StripeBillingWebhooksService = StripeBillingWebhooksService_1 = class StripeBillingWebhooksService {
    constructor(stripeBilling, syncService, eventEmitter, configService, planSubscriptionModel, tenantModel, webhookEventModel) {
        this.stripeBilling = stripeBilling;
        this.syncService = syncService;
        this.eventEmitter = eventEmitter;
        this.configService = configService;
        this.planSubscriptionModel = planSubscriptionModel;
        this.tenantModel = tenantModel;
        this.webhookEventModel = webhookEventModel;
        this.logger = new common_1.Logger(StripeBillingWebhooksService_1.name);
    }
    async handle(rawBody, signature) {
        this.stripeBilling.assertBillingAvailable();
        const webhookSecret = this.configService.get('stripeBilling.webhookSecret');
        if (!webhookSecret) {
            throw new common_1.BadRequestException('Stripe billing webhook secret is not configured.');
        }
        if (!signature) {
            throw new common_1.BadRequestException('Stripe signature header is missing.');
        }
        let event;
        try {
            event = this.stripeBilling.stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Webhook Error: ${error.message}`);
        }
        const existing = await this.webhookEventModel
            .query()
            .findOne({ stripeEventId: event.id });
        if (existing?.processedAt) {
            return;
        }
        let record = existing;
        if (!record) {
            try {
                record = await this.webhookEventModel.query().insert({
                    stripeEventId: event.id,
                    type: event.type,
                    payload: JSON.stringify(event),
                });
            }
            catch {
                record = await this.webhookEventModel
                    .query()
                    .findOne({ stripeEventId: event.id });
            }
        }
        if (!record) {
            throw new Error(`Unable to record Stripe webhook event ${event.id}.`);
        }
        try {
            await this.processEvent(event);
            await record
                .$query()
                .patch({ processedAt: new Date(), error: null });
        }
        catch (error) {
            const message = error.message || 'Unknown webhook error';
            this.logger.error(`Stripe webhook ${event.id} failed: ${message}`);
            await record.$query().patch({ error: message.slice(0, 2000) });
            throw error;
        }
    }
    async processEvent(event) {
        switch (event.type) {
            case 'checkout.session.completed':
                await this.handleCheckoutCompleted(event.data.object);
                break;
            case 'customer.subscription.created':
            case 'customer.subscription.updated':
            case 'customer.subscription.deleted':
                await this.handleSubscriptionChange(event.data.object);
                break;
            case 'invoice.paid':
            case 'invoice.payment_succeeded':
                await this.handleInvoicePayment(event.data.object, SubscriptionPlan_1.SubscriptionPaymentStatus.Succeed);
                break;
            case 'invoice.payment_failed':
                await this.handleInvoicePayment(event.data.object, SubscriptionPlan_1.SubscriptionPaymentStatus.Failed);
                break;
            default:
                this.logger.debug(`Unhandled Stripe Billing event: ${event.type}`);
        }
    }
    async handleCheckoutCompleted(session) {
        if (!session.subscription)
            return;
        const tenantId = this.getTenantIdFromMetadata(session.metadata) ||
            (await this.findTenantIdByCustomer(session.customer));
        if (!tenantId) {
            throw new Error(`Unable to resolve the tenant for checkout session ${session.id}.`);
        }
        const subscription = await this.stripeBilling.stripe.subscriptions.retrieve(typeof session.subscription === 'string'
            ? session.subscription
            : session.subscription.id);
        await this.syncService.syncFromStripeSubscription(tenantId, subscription);
    }
    async handleSubscriptionChange(subscription) {
        const tenantId = this.getTenantIdFromMetadata(subscription.metadata) ||
            (await this.findTenantIdByCustomer(subscription.customer));
        if (!tenantId) {
            throw new Error(`Unable to resolve the tenant for Stripe subscription ${subscription.id}.`);
        }
        await this.syncService.syncFromStripeSubscription(tenantId, subscription);
    }
    async handleInvoicePayment(invoice, status) {
        const subscriptionId = invoice.subscription
            ? typeof invoice.subscription === 'string'
                ? invoice.subscription
                : invoice.subscription.id
            : null;
        let localSubscription = subscriptionId
            ? await this.planSubscriptionModel
                .query()
                .findOne({ stripeSubscriptionId: subscriptionId })
            : null;
        if (!localSubscription && subscriptionId) {
            const tenantId = await this.findTenantIdByCustomer(invoice.customer);
            if (tenantId) {
                const stripeSubscription = await this.stripeBilling.stripe.subscriptions.retrieve(subscriptionId);
                await this.syncService.syncFromStripeSubscription(tenantId, stripeSubscription);
                localSubscription = await this.planSubscriptionModel
                    .query()
                    .findOne({ stripeSubscriptionId: subscriptionId });
            }
        }
        if (!localSubscription) {
            this.logger.warn(`Unable to find a local subscription for Stripe invoice ${invoice.id}.`);
            return;
        }
        await localSubscription.$query().patch({ paymentStatus: status });
        const eventName = status === SubscriptionPlan_1.SubscriptionPaymentStatus.Succeed
            ? events_1.events.subscription.onSubscriptionPaymentSucceed
            : events_1.events.subscription.onSubscriptionPaymentFailed;
        await this.eventEmitter.emitAsync(eventName, {
            subscriptionSlug: localSubscription.slug || 'main',
        });
    }
    getTenantIdFromMetadata(metadata) {
        const raw = metadata?.tenantId || metadata?.tenant_id;
        const tenantId = Number(raw);
        return Number.isFinite(tenantId) && tenantId > 0 ? tenantId : null;
    }
    async findTenantIdByCustomer(customer) {
        if (!customer)
            return null;
        const customerId = typeof customer === 'string' ? customer : customer.id;
        const tenant = await this.tenantModel
            .query()
            .findOne({ stripeCustomerId: customerId });
        return tenant?.id ?? null;
    }
};
exports.StripeBillingWebhooksService = StripeBillingWebhooksService;
exports.StripeBillingWebhooksService = StripeBillingWebhooksService = StripeBillingWebhooksService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, common_1.Inject)(PlanSubscription_1.PlanSubscription.name)),
    __param(5, (0, common_1.Inject)(TenantModel_1.TenantModel.name)),
    __param(6, (0, common_1.Inject)(StripeWebhookEvent_1.StripeWebhookEvent.name)),
    __metadata("design:paramtypes", [StripeBillingService_1.StripeBillingService,
        SyncStripeSubscription_service_1.SyncStripeSubscriptionService,
        event_emitter_1.EventEmitter2,
        config_1.ConfigService, Object, Object, Object])
], StripeBillingWebhooksService);
//# sourceMappingURL=StripeBillingWebhooks.service.js.map