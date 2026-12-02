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
exports.SendPaymentReceiveMailNotification = void 0;
const bullmq_1 = require("bullmq");
const bullmq_2 = require("@nestjs/bullmq");
const common_1 = require("@nestjs/common");
const constants_1 = require("../constants");
const utils_1 = require("../utils");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const ContactMailNotification_1 = require("../../MailNotification/ContactMailNotification");
const PaymentReceived_1 = require("../models/PaymentReceived");
const GetPaymentReceived_service_1 = require("../queries/GetPaymentReceived.service");
const utils_2 = require("../../MailNotification/utils");
const Mail_1 = require("../../Mail/Mail");
const MailTransporter_service_1 = require("../../Mail/MailTransporter.service");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
const GetPaymentReceivedMailTemplate_service_1 = require("../queries/GetPaymentReceivedMailTemplate.service");
let SendPaymentReceiveMailNotification = class SendPaymentReceiveMailNotification {
    constructor(getPaymentService, contactMailNotification, eventEmitter, mailTransport, tenancyContext, paymentMailTemplate, sendPaymentMailQueue, paymentReceiveModel) {
        this.getPaymentService = getPaymentService;
        this.contactMailNotification = contactMailNotification;
        this.eventEmitter = eventEmitter;
        this.mailTransport = mailTransport;
        this.tenancyContext = tenancyContext;
        this.paymentMailTemplate = paymentMailTemplate;
        this.sendPaymentMailQueue = sendPaymentMailQueue;
        this.paymentReceiveModel = paymentReceiveModel;
        this.getMailOptions = async (paymentId, defaultSubject = constants_1.DEFAULT_PAYMENT_MAIL_SUBJECT, defaultContent = constants_1.DEFAULT_PAYMENT_MAIL_CONTENT) => {
            const paymentReceived = await this.paymentReceiveModel()
                .query()
                .findById(paymentId)
                .throwIfNotFound();
            const formatArgs = await this.textFormatter(paymentReceived.id);
            const mailOptions = await this.contactMailNotification.getDefaultMailOptions(paymentReceived.customerId);
            return {
                ...mailOptions,
                message: defaultContent,
                subject: defaultSubject,
                attachPdf: true,
                formatArgs,
            };
        };
        this.textFormatter = async (invoiceId) => {
            const payment = await this.getPaymentService.getPaymentReceive(invoiceId);
            const commonArgs = await this.contactMailNotification.getCommonFormatArgs();
            const paymentArgs = (0, utils_1.transformPaymentReceivedToMailDataArgs)(payment);
            return {
                ...commonArgs,
                ...paymentArgs,
            };
        };
        this.formattedMailOptions = async (paymentReceiveId, mailOptions) => {
            const formatterArgs = await this.textFormatter(paymentReceiveId);
            const formattedOptions = await this.contactMailNotification.formatMailOptions(mailOptions, formatterArgs);
            const message = await this.paymentMailTemplate.getMailTemplate(paymentReceiveId, {
                message: formattedOptions.message,
                preview: formattedOptions.message,
            });
            return { ...formattedOptions, message };
        };
        this.getFormattedMailOptions = async (paymentReceiveId, messageDTO) => {
            const formatterArgs = await this.textFormatter(paymentReceiveId);
            const defaultMessageOpts = await this.getMailOptions(paymentReceiveId);
            const parsedMessageOpts = (0, utils_2.mergeAndValidateMailOptions)(defaultMessageOpts, messageDTO);
            return this.contactMailNotification.formatMailOptions(parsedMessageOpts, formatterArgs);
        };
    }
    async triggerMail(paymentReceivedId, messageOptions) {
        const tenant = await this.tenancyContext.getTenant();
        const user = await this.tenancyContext.getSystemUser();
        const organizationId = tenant.organizationId;
        const userId = user.id;
        const payload = {
            paymentReceivedId,
            messageOptions,
            userId,
            organizationId,
        };
        await this.sendPaymentMailQueue.add(constants_1.SEND_PAYMENT_RECEIVED_MAIL_JOB, payload);
        await this.eventEmitter.emitAsync(events_1.events.paymentReceive.onPreMailSend, {
            paymentReceivedId,
            messageOptions,
        });
    }
    async sendMail(paymentReceiveId, messageDTO) {
        const formattedMessageOptions = await this.getFormattedMailOptions(paymentReceiveId, messageDTO);
        const mail = new Mail_1.Mail()
            .setSubject(formattedMessageOptions.subject)
            .setTo(formattedMessageOptions.to)
            .setCC(formattedMessageOptions.cc)
            .setBCC(formattedMessageOptions.bcc)
            .setContent(formattedMessageOptions.message);
        const eventPayload = {
            paymentReceiveId,
            messageOptions: formattedMessageOptions,
        };
        await this.eventEmitter.emitAsync(events_1.events.paymentReceive.onMailSend, eventPayload);
        await this.mailTransport.send(mail);
        await this.eventEmitter.emitAsync(events_1.events.paymentReceive.onMailSent, eventPayload);
    }
};
exports.SendPaymentReceiveMailNotification = SendPaymentReceiveMailNotification;
exports.SendPaymentReceiveMailNotification = SendPaymentReceiveMailNotification = __decorate([
    (0, common_1.Injectable)(),
    __param(6, (0, bullmq_2.InjectQueue)(constants_1.SEND_PAYMENT_RECEIVED_MAIL_QUEUE)),
    __param(7, (0, common_1.Inject)(PaymentReceived_1.PaymentReceived.name)),
    __metadata("design:paramtypes", [GetPaymentReceived_service_1.GetPaymentReceivedService,
        ContactMailNotification_1.ContactMailNotification,
        event_emitter_1.EventEmitter2,
        MailTransporter_service_1.MailTransporter,
        TenancyContext_service_1.TenancyContext,
        GetPaymentReceivedMailTemplate_service_1.GetPaymentReceivedMailTemplate,
        bullmq_1.Queue, Function])
], SendPaymentReceiveMailNotification);
//# sourceMappingURL=PaymentReceivedMailNotification.js.map