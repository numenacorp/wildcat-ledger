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
exports.CreateInvoiceCheckoutSession = void 0;
const StripePaymentService_1 = require("../StripePayment/StripePaymentService");
const common_1 = require("@nestjs/common");
const nestjs_cls_1 = require("nestjs-cls");
const SaleInvoice_1 = require("../SaleInvoices/models/SaleInvoice");
const PaymentLink_1 = require("./models/PaymentLink");
const TenantModel_1 = require("../System/models/TenantModel");
const config_1 = require("@nestjs/config");
const payment_link_utils_1 = require("./payment-link.utils");
const origin = 'http://localhost';
let CreateInvoiceCheckoutSession = class CreateInvoiceCheckoutSession {
    constructor(stripePaymentService, configService, clsService, saleInvoiceModel, paymentLinkModel, systemTenantModel) {
        this.stripePaymentService = stripePaymentService;
        this.configService = configService;
        this.clsService = clsService;
        this.saleInvoiceModel = saleInvoiceModel;
        this.paymentLinkModel = paymentLinkModel;
        this.systemTenantModel = systemTenantModel;
    }
    async createInvoiceCheckoutSession(publicPaymentLinkId) {
        const paymentLink = await this.paymentLinkModel
            .query()
            .findOne('linkId', publicPaymentLinkId)
            .where('resourceType', 'SaleInvoice')
            .throwIfNotFound();
        const callerOrganizationId = this.clsService.get('organizationId');
        const tenant = await this.systemTenantModel
            .query()
            .findById(paymentLink.tenantId)
            .throwIfNotFound();
        (0, payment_link_utils_1.assertPaymentLinkAccessible)(paymentLink, tenant.organizationId, callerOrganizationId);
        this.clsService.set('organizationId', tenant.organizationId);
        const invoice = await this.saleInvoiceModel()
            .query()
            .findById(paymentLink.resourceId)
            .withGraphFetched('paymentMethods')
            .throwIfNotFound();
        const stripePaymentMethod = invoice.paymentMethods?.find((method) => method.paymentIntegration?.service === 'Stripe');
        const stripeAccountId = stripePaymentMethod?.paymentIntegration?.accountId;
        const _paymentIntegrationId = stripePaymentMethod?.paymentIntegration?.id;
        const session = await this.createCheckoutSession(invoice, stripeAccountId, {
            tenantId: paymentLink.tenantId,
            paymentLinkId: paymentLink.id,
        });
        return {
            sessionId: session.id,
            publishableKey: this.configService.get('stripePayment.publishableKey'),
            redirectTo: session.url,
        };
    }
    createCheckoutSession(invoice, stripeAccountId, metadata) {
        return this.stripePaymentService.stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [
                {
                    price_data: {
                        currency: invoice.currencyCode,
                        product_data: {
                            name: invoice.invoiceNo,
                        },
                        unit_amount: invoice.total * 100,
                    },
                    quantity: 1,
                },
            ],
            mode: 'payment',
            success_url: `${origin}/success`,
            cancel_url: `${origin}/cancel`,
            metadata: {
                saleInvoiceId: invoice.id,
                resource: 'SaleInvoice',
                ...metadata,
            },
        }, { stripeAccount: stripeAccountId });
    }
};
exports.CreateInvoiceCheckoutSession = CreateInvoiceCheckoutSession;
exports.CreateInvoiceCheckoutSession = CreateInvoiceCheckoutSession = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(SaleInvoice_1.SaleInvoice.name)),
    __param(4, (0, common_1.Inject)(PaymentLink_1.PaymentLink.name)),
    __param(5, (0, common_1.Inject)(TenantModel_1.TenantModel.name)),
    __metadata("design:paramtypes", [StripePaymentService_1.StripePaymentService,
        config_1.ConfigService,
        nestjs_cls_1.ClsService, Function, Object, Object])
], CreateInvoiceCheckoutSession);
//# sourceMappingURL=CreateInvoiceCheckoutSession.js.map