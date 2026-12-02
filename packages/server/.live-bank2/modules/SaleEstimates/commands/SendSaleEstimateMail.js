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
exports.SendSaleEstimateMail = void 0;
const bullmq_1 = require("@nestjs/bullmq");
const bullmq_2 = require("bullmq");
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const ContactMailNotification_1 = require("../../MailNotification/ContactMailNotification");
const constants_1 = require("../constants");
const GetSaleEstimate_service_1 = require("../queries/GetSaleEstimate.service");
const utils_1 = require("../utils");
const GetSaleEstimatePdf_1 = require("../queries/GetSaleEstimatePdf");
const events_1 = require("../../../common/events/events");
const SaleEstimate_1 = require("../models/SaleEstimate");
const utils_2 = require("../../MailNotification/utils");
const SaleEstimates_types_1 = require("../types/SaleEstimates.types");
const Mail_1 = require("../../Mail/Mail");
const MailTransporter_service_1 = require("../../Mail/MailTransporter.service");
const GetSaleEstimateMailTemplate_service_1 = require("../queries/GetSaleEstimateMailTemplate.service");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
let SendSaleEstimateMail = class SendSaleEstimateMail {
    constructor(estimatePdf, getSaleEstimateService, contactMailNotification, getEstimateMailTemplate, eventPublisher, mailTransporter, tenancyContext, saleEstimateModel, sendEstimateMailQueue) {
        this.estimatePdf = estimatePdf;
        this.getSaleEstimateService = getSaleEstimateService;
        this.contactMailNotification = contactMailNotification;
        this.getEstimateMailTemplate = getEstimateMailTemplate;
        this.eventPublisher = eventPublisher;
        this.mailTransporter = mailTransporter;
        this.tenancyContext = tenancyContext;
        this.saleEstimateModel = saleEstimateModel;
        this.sendEstimateMailQueue = sendEstimateMailQueue;
        this.formatterArgs = async (estimateId) => {
            const estimate = await this.getSaleEstimateService.getEstimate(estimateId);
            const commonArgs = await this.contactMailNotification.getCommonFormatArgs();
            return {
                ...commonArgs,
                ...(0, utils_1.transformEstimateToMailDataArgs)(estimate),
            };
        };
        this.getMailOptions = async (saleEstimateId, defaultSubject = constants_1.DEFAULT_ESTIMATE_REMINDER_MAIL_SUBJECT, defaultMessage = constants_1.DEFAULT_ESTIMATE_REMINDER_MAIL_CONTENT) => {
            const saleEstimate = await this.saleEstimateModel()
                .query()
                .findById(saleEstimateId)
                .throwIfNotFound();
            const formatArgs = await this.formatterArgs(saleEstimateId);
            const mailOptions = await this.contactMailNotification.getDefaultMailOptions(saleEstimate.customerId);
            return {
                ...mailOptions,
                message: defaultMessage,
                subject: defaultSubject,
                attachEstimate: true,
                formatArgs,
            };
        };
        this.formatMailOptions = async (saleEstimateId, mailOptions) => {
            const formatterArgs = await this.formatterArgs(saleEstimateId);
            const formattedOptions = await this.contactMailNotification.formatMailOptions(mailOptions, formatterArgs);
            const message = await this.getEstimateMailTemplate.getMailTemplate(saleEstimateId, {
                message: formattedOptions.message,
                preview: formattedOptions.message,
            });
            return { ...formattedOptions, message };
        };
    }
    async triggerMail(saleEstimateId, messageOptions) {
        const tenant = await this.tenancyContext.getTenant();
        const user = await this.tenancyContext.getSystemUser();
        const organizationId = tenant.organizationId;
        const userId = user.id;
        const payload = {
            saleEstimateId,
            messageOptions,
            userId,
            organizationId,
        };
        await this.sendEstimateMailQueue.add(SaleEstimates_types_1.SendSaleEstimateMailJob, payload);
        await this.eventPublisher.emitAsync(events_1.events.saleEstimate.onPreMailSend, {
            saleEstimateId,
            messageOptions,
        });
    }
    async getFormattedMailOptions(saleEstimateId, messageOptions) {
        const defaultMessageOptions = await this.getMailOptions(saleEstimateId);
        const parsedMessageOptions = (0, utils_2.mergeAndValidateMailOptions)(defaultMessageOptions, messageOptions);
        return this.formatMailOptions(saleEstimateId, parsedMessageOptions);
    }
    async sendMail(saleEstimateId, messageOptions) {
        const formattedOptions = await this.getFormattedMailOptions(saleEstimateId, messageOptions);
        const mail = new Mail_1.Mail()
            .setSubject(formattedOptions.subject)
            .setTo(formattedOptions.to)
            .setCC(formattedOptions.cc)
            .setBCC(formattedOptions.bcc)
            .setContent(formattedOptions.message);
        if (formattedOptions.attachEstimate) {
            const [estimatePdfBuffer, estimateFilename] = await this.estimatePdf.getSaleEstimatePdf(saleEstimateId);
            mail.setAttachments([
                {
                    filename: `${estimateFilename}.pdf`,
                    content: estimatePdfBuffer,
                },
            ]);
        }
        const eventPayload = {
            saleEstimateId,
            messageOptions,
            formattedOptions,
        };
        await this.eventPublisher.emitAsync(events_1.events.saleEstimate.onMailSend, eventPayload);
        await this.mailTransporter.send(mail);
        await this.eventPublisher.emitAsync(events_1.events.saleEstimate.onMailSent, eventPayload);
    }
};
exports.SendSaleEstimateMail = SendSaleEstimateMail;
exports.SendSaleEstimateMail = SendSaleEstimateMail = __decorate([
    (0, common_1.Injectable)(),
    __param(7, (0, common_1.Inject)(SaleEstimate_1.SaleEstimate.name)),
    __param(8, (0, bullmq_1.InjectQueue)(SaleEstimates_types_1.SendSaleEstimateMailQueue)),
    __metadata("design:paramtypes", [GetSaleEstimatePdf_1.GetSaleEstimatePdf,
        GetSaleEstimate_service_1.GetSaleEstimate,
        ContactMailNotification_1.ContactMailNotification,
        GetSaleEstimateMailTemplate_service_1.GetSaleEstimateMailTemplateService,
        event_emitter_1.EventEmitter2,
        MailTransporter_service_1.MailTransporter,
        TenancyContext_service_1.TenancyContext, Function, bullmq_2.Queue])
], SendSaleEstimateMail);
//# sourceMappingURL=SendSaleEstimateMail.js.map