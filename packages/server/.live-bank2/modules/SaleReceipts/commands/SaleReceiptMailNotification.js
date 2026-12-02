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
exports.SaleReceiptMailNotification = void 0;
const bullmq_1 = require("@nestjs/bullmq");
const bullmq_2 = require("bullmq");
const constants_1 = require("../constants");
const utils_1 = require("../../MailNotification/utils");
const utils_2 = require("../utils");
const common_1 = require("@nestjs/common");
const GetSaleReceipt_service_1 = require("../queries/GetSaleReceipt.service");
const SaleReceiptsPdf_service_1 = require("../queries/SaleReceiptsPdf.service");
const ContactMailNotification_1 = require("../../MailNotification/ContactMailNotification");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const SaleReceipt_1 = require("../models/SaleReceipt");
const MailTransporter_service_1 = require("../../Mail/MailTransporter.service");
const Mail_1 = require("../../Mail/Mail");
const GetSaleReceiptMailTemplate_service_1 = require("../queries/GetSaleReceiptMailTemplate.service");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
let SaleReceiptMailNotification = class SaleReceiptMailNotification {
    constructor(getSaleReceiptService, receiptPdfService, contactMailNotification, eventEmitter, mailTransporter, tenancyContext, getReceiptMailTemplateService, saleReceiptModel, sendSaleReceiptMailProcess) {
        this.getSaleReceiptService = getSaleReceiptService;
        this.receiptPdfService = receiptPdfService;
        this.contactMailNotification = contactMailNotification;
        this.eventEmitter = eventEmitter;
        this.mailTransporter = mailTransporter;
        this.tenancyContext = tenancyContext;
        this.getReceiptMailTemplateService = getReceiptMailTemplateService;
        this.saleReceiptModel = saleReceiptModel;
        this.sendSaleReceiptMailProcess = sendSaleReceiptMailProcess;
        this.textFormatterArgs = async (receiptId) => {
            const receipt = await this.getSaleReceiptService.getSaleReceipt(receiptId);
            const commonArgs = await this.contactMailNotification.getCommonFormatArgs();
            return {
                ...commonArgs,
                ...(0, utils_2.transformReceiptToMailDataArgs)(receipt),
            };
        };
        this.getFormatMailOptions = async (saleReceiptId, messageOpts) => {
            const defaultMessageOptions = await this.getMailOptions(saleReceiptId);
            const parsedMessageOpts = (0, utils_1.mergeAndValidateMailOptions)(defaultMessageOptions, messageOpts);
            return this.formatEstimateMailOptions(saleReceiptId, parsedMessageOpts);
        };
    }
    async triggerMail(saleReceiptId, messageOptions) {
        const tenant = await this.tenancyContext.getTenant();
        const user = await this.tenancyContext.getSystemUser();
        const organizationId = tenant.organizationId;
        const userId = user.id;
        const payload = {
            saleReceiptId,
            messageOpts: messageOptions,
            userId,
            organizationId,
        };
        await this.sendSaleReceiptMailProcess.add(constants_1.SendSaleReceiptMailJob, {
            ...payload,
        });
        await this.eventEmitter.emitAsync(events_1.events.saleReceipt.onPreMailSend, {
            saleReceiptId,
            messageOptions,
        });
    }
    async getMailOptions(saleReceiptId) {
        const saleReceipt = await this.saleReceiptModel()
            .query()
            .findById(saleReceiptId)
            .throwIfNotFound();
        const formatArgs = await this.textFormatterArgs(saleReceiptId);
        const mailOptions = await this.contactMailNotification.getDefaultMailOptions(saleReceipt.customerId);
        return {
            ...mailOptions,
            message: constants_1.DEFAULT_RECEIPT_MAIL_CONTENT,
            subject: constants_1.DEFAULT_RECEIPT_MAIL_SUBJECT,
            attachReceipt: true,
            formatArgs,
        };
    }
    async formatEstimateMailOptions(receiptId, mailOptions) {
        const formatterArgs = await this.textFormatterArgs(receiptId);
        const formattedOptions = (await this.contactMailNotification.formatMailOptions(mailOptions, formatterArgs));
        const message = await this.getReceiptMailTemplateService.getMailTemplate(receiptId, {
            message: formattedOptions.message,
        });
        return { ...formattedOptions, message };
    }
    async sendMail(saleReceiptId, messageOpts) {
        const formattedMessageOptions = await this.getFormatMailOptions(saleReceiptId, messageOpts);
        const mail = new Mail_1.Mail()
            .setSubject(formattedMessageOptions.subject)
            .setTo(formattedMessageOptions.to)
            .setCC(formattedMessageOptions.cc)
            .setBCC(formattedMessageOptions.bcc)
            .setContent(formattedMessageOptions.message);
        if (formattedMessageOptions.attachReceipt) {
            const [receiptPdfBuffer, filename] = await this.receiptPdfService.saleReceiptPdf(saleReceiptId);
            mail.setAttachments([
                { filename: `${filename}.pdf`, content: receiptPdfBuffer },
            ]);
        }
        const eventPayload = {
            saleReceiptId,
            messageOptions: {},
        };
        await this.eventEmitter.emitAsync(events_1.events.saleReceipt.onMailSend, eventPayload);
        await this.mailTransporter.send(mail);
        await this.eventEmitter.emitAsync(events_1.events.saleReceipt.onMailSent, eventPayload);
    }
};
exports.SaleReceiptMailNotification = SaleReceiptMailNotification;
exports.SaleReceiptMailNotification = SaleReceiptMailNotification = __decorate([
    (0, common_1.Injectable)(),
    __param(7, (0, common_1.Inject)(SaleReceipt_1.SaleReceipt.name)),
    __param(8, (0, bullmq_1.InjectQueue)(constants_1.SendSaleReceiptMailQueue)),
    __metadata("design:paramtypes", [GetSaleReceipt_service_1.GetSaleReceipt,
        SaleReceiptsPdf_service_1.SaleReceiptsPdfService,
        ContactMailNotification_1.ContactMailNotification,
        event_emitter_1.EventEmitter2,
        MailTransporter_service_1.MailTransporter,
        TenancyContext_service_1.TenancyContext,
        GetSaleReceiptMailTemplate_service_1.GetSaleReceiptMailTemplateService, Function, bullmq_2.Queue])
], SaleReceiptMailNotification);
//# sourceMappingURL=SaleReceiptMailNotification.js.map