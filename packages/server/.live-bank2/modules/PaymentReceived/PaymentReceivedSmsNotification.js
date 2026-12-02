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
exports.PaymentReceivedSmsNotification = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("bullmq");
const bullmq_2 = require("@nestjs/bullmq");
const event_emitter_1 = require("@nestjs/event-emitter");
const TenancyContext_service_1 = require("../Tenancy/TenancyContext.service");
const SmsNotificationSettings_service_1 = require("../Settings/SmsNotificationSettings.service");
const ServiceError_1 = require("../Items/ServiceError");
const format_message_1 = require("../../utils/format-message");
const format_number_1 = require("../../utils/format-number");
const SMS_constants_1 = require("../SMS/SMS.constants");
const PaymentReceived_1 = require("./models/PaymentReceived");
const events_1 = require("../../common/events/events");
let PaymentReceivedSmsNotification = class PaymentReceivedSmsNotification {
    constructor(paymentReceivedModel, tenancyContext, eventEmitter, smsNotificationSettings, smsQueue) {
        this.paymentReceivedModel = paymentReceivedModel;
        this.tenancyContext = tenancyContext;
        this.eventEmitter = eventEmitter;
        this.smsNotificationSettings = smsNotificationSettings;
        this.smsQueue = smsQueue;
    }
    async triggerSms(paymentReceiveId) {
        const paymentReceive = (await this.paymentReceivedModel()
            .query()
            .findById(paymentReceiveId)
            .withGraphFetched('customer')
            .withGraphFetched('entries.invoice')
            .throwIfNotFound());
        this.validateCustomerPhoneNumber(paymentReceive.customer?.personalPhone);
        await this.eventEmitter.emitAsync(events_1.events.paymentReceive.onNotifySms, {
            paymentReceiveId,
            paymentReceive,
        });
        const message = await this.formatPaymentMessage(paymentReceive);
        await this.enqueueSms(paymentReceive.customer.personalPhone, message);
        await this.eventEmitter.emitAsync(events_1.events.paymentReceive.onNotifiedSms, {
            paymentReceiveId,
            paymentReceive,
        });
        return paymentReceive;
    }
    async notifyDetailsBySmsAfterCreation(paymentReceiveId) {
        const isEnabled = await this.smsNotificationSettings.isNotificationEnabled('payment-receive-details');
        if (!isEnabled)
            return;
        await this.triggerSms(paymentReceiveId);
    }
    async getSmsDetails(paymentReceiveId) {
        const paymentReceive = (await this.paymentReceivedModel()
            .query()
            .findById(paymentReceiveId)
            .withGraphFetched('customer')
            .withGraphFetched('entries.invoice')
            .throwIfNotFound());
        const message = await this.formatPaymentMessage(paymentReceive);
        return {
            customerName: paymentReceive.customer.displayName,
            customerPhoneNumber: paymentReceive.customer.personalPhone,
            smsMessage: message,
        };
    }
    validateCustomerPhoneNumber(phone) {
        if (!phone || phone.trim().length === 0) {
            throw new ServiceError_1.ServiceError('CUSTOMER_HAS_NO_PHONE_NUMBER', 'The customer does not have a personal phone number.');
        }
    }
    async formatPaymentMessage(paymentReceive) {
        const tenantMetadata = await this.tenancyContext.getTenantMetadata();
        const template = await this.smsNotificationSettings.getSmsMessage('payment-receive-details');
        const amount = (0, format_number_1.formatNumber)(paymentReceive.amount, {
            currencyCode: paymentReceive.currencyCode,
        });
        const invoiceNumbers = paymentReceive.entries
            .map((entry) => entry.invoice?.invoiceNo)
            .filter(Boolean)
            .join(', ');
        return (0, format_message_1.formatMessage)(template, {
            Amount: amount,
            ReferenceNumber: paymentReceive.referenceNo,
            CustomerName: paymentReceive.customer.displayName,
            PaymentNumber: paymentReceive.paymentReceiveNo,
            InvoiceNumber: invoiceNumbers,
            CompanyName: tenantMetadata.name,
        });
    }
    async enqueueSms(to, body) {
        const tenant = await this.tenancyContext.getTenant();
        const user = await this.tenancyContext.getSystemUser();
        await this.smsQueue.add(SMS_constants_1.SMS_SEND_JOB, {
            to,
            body,
            organizationId: tenant.organizationId,
            userId: user.id,
        });
    }
};
exports.PaymentReceivedSmsNotification = PaymentReceivedSmsNotification;
exports.PaymentReceivedSmsNotification = PaymentReceivedSmsNotification = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(PaymentReceived_1.PaymentReceived.name)),
    __param(4, (0, bullmq_2.InjectQueue)(SMS_constants_1.SMS_QUEUE)),
    __metadata("design:paramtypes", [Function, TenancyContext_service_1.TenancyContext,
        event_emitter_1.EventEmitter2,
        SmsNotificationSettings_service_1.SmsNotificationSettingsService,
        bullmq_1.Queue])
], PaymentReceivedSmsNotification);
//# sourceMappingURL=PaymentReceivedSmsNotification.js.map