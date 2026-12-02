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
exports.StripeWebhooksSubscriber = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const nestjs_cls_1 = require("nestjs-cls");
const CreatePaymentReceivedStripePayment_1 = require("../CreatePaymentReceivedStripePayment");
const events_1 = require("../../../common/events/events");
const PaymentIntegration_model_1 = require("../models/PaymentIntegration.model");
const TenantModel_1 = require("../../System/models/TenantModel");
const SystemUser_1 = require("../../System/models/SystemUser");
let StripeWebhooksSubscriber = class StripeWebhooksSubscriber {
    constructor(createPaymentReceiveStripePayment, clsService, systemUserModel, paymentIntegrationModel, tenantModel) {
        this.createPaymentReceiveStripePayment = createPaymentReceiveStripePayment;
        this.clsService = clsService;
        this.systemUserModel = systemUserModel;
        this.paymentIntegrationModel = paymentIntegrationModel;
        this.tenantModel = tenantModel;
    }
    async handleCheckoutSessionCompleted({ event, }) {
        const { metadata } = event.data.object;
        const tenantId = parseInt(metadata.tenantId, 10);
        const saleInvoiceId = parseInt(metadata.saleInvoiceId, 10);
        const tenant = await this.tenantModel
            .query()
            .findOne({ id: tenantId })
            .throwIfNotFound();
        const user = await this.systemUserModel
            .query()
            .findOne({
            tenantId: tenant.id,
        })
            .modify('active')
            .throwIfNotFound();
        this.clsService.set('organizationId', tenant.organizationId);
        this.clsService.set('userId', user.id);
        const amount = event.data.object.amount_total;
        const amountInDollars = amount / 100;
        await this.createPaymentReceiveStripePayment.createPaymentReceived(saleInvoiceId, amountInDollars);
    }
    async handleAccountUpdated({ event }) {
        const { metadata } = event.data.object;
        const account = event.data.object;
        const tenantId = parseInt(metadata.tenantId, 10);
        if (!metadata?.paymentIntegrationId || !metadata.tenantId)
            return;
        await this.tenantModel.query().findById(tenantId).throwIfNotFound();
        if (account.capabilities.card_payments === 'active') {
            await this.paymentIntegrationModel()
                .query()
                .findById(metadata?.paymentIntegrationId)
                .patch({
                active: true,
            });
        }
    }
};
exports.StripeWebhooksSubscriber = StripeWebhooksSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.stripeWebhooks.onCheckoutSessionCompleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], StripeWebhooksSubscriber.prototype, "handleCheckoutSessionCompleted", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.stripeWebhooks.onAccountUpdated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], StripeWebhooksSubscriber.prototype, "handleAccountUpdated", null);
exports.StripeWebhooksSubscriber = StripeWebhooksSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(SystemUser_1.SystemUser.name)),
    __param(3, (0, common_1.Inject)(PaymentIntegration_model_1.PaymentIntegration.name)),
    __param(4, (0, common_1.Inject)(TenantModel_1.TenantModel.name)),
    __metadata("design:paramtypes", [CreatePaymentReceivedStripePayment_1.CreatePaymentReceiveStripePayment,
        nestjs_cls_1.ClsService, Object, Function, Object])
], StripeWebhooksSubscriber);
//# sourceMappingURL=StripeWebhooksSubscriber.js.map