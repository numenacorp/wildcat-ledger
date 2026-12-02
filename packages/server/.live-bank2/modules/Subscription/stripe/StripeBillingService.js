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
var StripeBillingService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.StripeBillingService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const stripe_1 = require("stripe");
const ServiceError_1 = require("../../Items/ServiceError");
const types_1 = require("../types");
const STRIPE_API_VERSION = '2024-06-20';
let StripeBillingService = StripeBillingService_1 = class StripeBillingService {
    constructor(configService) {
        this.configService = configService;
        this.logger = new common_1.Logger(StripeBillingService_1.name);
        this.client = null;
    }
    get isCloud() {
        return this.configService.get('cloud.hostedOnCloud') === true;
    }
    assertBillingAvailable() {
        if (!this.isCloud) {
            throw new ServiceError_1.ServiceError(types_1.ERRORS.BILLING_NOT_AVAILABLE, 'Billing is only available on Bigcapital Cloud.');
        }
    }
    get stripe() {
        this.assertBillingAvailable();
        if (!this.client) {
            const secretKey = this.configService.get('stripeBilling.secretKey');
            if (!secretKey) {
                throw new ServiceError_1.ServiceError(types_1.ERRORS.STRIPE_BILLING_NOT_CONFIGURED, 'Stripe billing is not configured. Set STRIPE_BILLING_SECRET_KEY.');
            }
            this.client = new stripe_1.default(secretKey, { apiVersion: STRIPE_API_VERSION });
        }
        return this.client;
    }
    async getOrCreateCustomer(tenant, user) {
        this.assertBillingAvailable();
        const stripe = this.stripe;
        if (tenant.stripeCustomerId) {
            try {
                const customer = await stripe.customers.retrieve(tenant.stripeCustomerId);
                if (!customer.deleted) {
                    return customer;
                }
            }
            catch (error) {
                this.logger.warn(`Unable to retrieve Stripe customer ${tenant.stripeCustomerId}: ${error.message}`);
            }
        }
        const customer = await stripe.customers.create({
            email: user.email,
            name: tenant.metadata?.name ||
                [user.firstName, user.lastName].filter(Boolean).join(' ') ||
                user.email,
            metadata: {
                tenantId: String(tenant.id),
                organizationId: tenant.organizationId,
            },
        }, { idempotencyKey: `bigcapital-customer-${tenant.id}` });
        await tenant.$query().patch({ stripeCustomerId: customer.id });
        return customer;
    }
    async createPortalSession(customerId) {
        this.assertBillingAvailable();
        const baseUrl = this.configService.get('app.baseUrl') || 'http://localhost:4000';
        const returnUrl = `${baseUrl}/preferences/billing`;
        const configuration = this.configService.get('stripeBilling.portalConfigurationId');
        return this.stripe.billingPortal.sessions.create({
            customer: customerId,
            return_url: returnUrl,
            ...(configuration ? { configuration } : {}),
        });
    }
};
exports.StripeBillingService = StripeBillingService;
exports.StripeBillingService = StripeBillingService = StripeBillingService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], StripeBillingService);
//# sourceMappingURL=StripeBillingService.js.map