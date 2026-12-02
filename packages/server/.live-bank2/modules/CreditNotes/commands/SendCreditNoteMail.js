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
exports.SendCreditNoteMail = void 0;
const bullmq_1 = require("@nestjs/bullmq");
const bullmq_2 = require("bullmq");
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const ContactMailNotification_1 = require("../../MailNotification/ContactMailNotification");
const constants_1 = require("../constants");
const GetCreditNote_service_1 = require("../queries/GetCreditNote.service");
const utils_1 = require("../utils");
const GetCreditNotePdf_serivce_1 = require("../queries/GetCreditNotePdf.serivce");
const events_1 = require("../../../common/events/events");
const CreditNote_1 = require("../models/CreditNote");
const utils_2 = require("../../MailNotification/utils");
const CreditNotes_types_1 = require("../types/CreditNotes.types");
const Mail_1 = require("../../Mail/Mail");
const MailTransporter_service_1 = require("../../Mail/MailTransporter.service");
const GetCreditNoteMailTemplate_service_1 = require("../queries/GetCreditNoteMailTemplate.service");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
let SendCreditNoteMail = class SendCreditNoteMail {
    constructor(creditNotePdf, getCreditNoteService, contactMailNotification, getCreditNoteMailTemplate, eventPublisher, mailTransporter, tenancyContext, creditNoteModel, sendCreditNoteMailQueue) {
        this.creditNotePdf = creditNotePdf;
        this.getCreditNoteService = getCreditNoteService;
        this.contactMailNotification = contactMailNotification;
        this.getCreditNoteMailTemplate = getCreditNoteMailTemplate;
        this.eventPublisher = eventPublisher;
        this.mailTransporter = mailTransporter;
        this.tenancyContext = tenancyContext;
        this.creditNoteModel = creditNoteModel;
        this.sendCreditNoteMailQueue = sendCreditNoteMailQueue;
        this.formatterArgs = async (creditNoteId) => {
            const creditNote = await this.getCreditNoteService.getCreditNote(creditNoteId);
            const commonArgs = await this.contactMailNotification.getCommonFormatArgs();
            return {
                ...commonArgs,
                ...(0, utils_1.transformCreditNoteToMailDataArgs)(creditNote),
            };
        };
        this.getMailOptions = async (creditNoteId, defaultSubject = constants_1.DEFAULT_CREDIT_NOTE_MAIL_SUBJECT, defaultMessage = constants_1.DEFAULT_CREDIT_NOTE_MAIL_CONTENT) => {
            const creditNote = await this.creditNoteModel()
                .query()
                .findById(creditNoteId)
                .throwIfNotFound();
            const formatArgs = await this.formatterArgs(creditNoteId);
            const mailOptions = await this.contactMailNotification.getDefaultMailOptions(creditNote.customerId);
            return {
                ...mailOptions,
                message: defaultMessage,
                subject: defaultSubject,
                attachPdf: true,
                formatArgs,
            };
        };
        this.formatMailOptions = async (creditNoteId, mailOptions) => {
            const formatterArgs = await this.formatterArgs(creditNoteId);
            const formattedOptions = await this.contactMailNotification.formatMailOptions(mailOptions, formatterArgs);
            const message = await this.getCreditNoteMailTemplate.getMailTemplate(creditNoteId, {
                message: formattedOptions.message,
                preview: formattedOptions.message,
            });
            return { ...formattedOptions, message };
        };
    }
    async triggerMail(creditNoteId, messageOptions) {
        const tenant = await this.tenancyContext.getTenant();
        const user = await this.tenancyContext.getSystemUser();
        const organizationId = tenant.organizationId;
        const userId = user.id;
        const payload = {
            creditNoteId,
            messageOptions,
            userId,
            organizationId,
        };
        await this.sendCreditNoteMailQueue.add(CreditNotes_types_1.SendCreditNoteMailJob, payload);
        await this.eventPublisher.emitAsync(events_1.events.creditNote.onPreMailSend, {
            creditNoteId,
            messageOptions,
        });
    }
    async getFormattedMailOptions(creditNoteId, messageOptions) {
        const defaultMessageOptions = await this.getMailOptions(creditNoteId);
        const parsedMessageOptions = (0, utils_2.mergeAndValidateMailOptions)(defaultMessageOptions, messageOptions);
        return this.formatMailOptions(creditNoteId, parsedMessageOptions);
    }
    async sendMail(creditNoteId, messageOptions) {
        const formattedOptions = await this.getFormattedMailOptions(creditNoteId, messageOptions);
        const mail = new Mail_1.Mail()
            .setSubject(formattedOptions.subject)
            .setTo(formattedOptions.to)
            .setCC(formattedOptions.cc)
            .setBCC(formattedOptions.bcc)
            .setContent(formattedOptions.message);
        if (formattedOptions.attachPdf) {
            const [creditNotePdfBuffer, creditNoteFilename] = await this.creditNotePdf.getCreditNotePdf(creditNoteId);
            mail.setAttachments([
                {
                    filename: `${creditNoteFilename}.pdf`,
                    content: creditNotePdfBuffer,
                },
            ]);
        }
        const eventPayload = {
            creditNoteId,
            messageOptions,
            formattedOptions,
        };
        await this.eventPublisher.emitAsync(events_1.events.creditNote.onMailSend, eventPayload);
        await this.mailTransporter.send(mail);
        await this.eventPublisher.emitAsync(events_1.events.creditNote.onMailSent, eventPayload);
    }
};
exports.SendCreditNoteMail = SendCreditNoteMail;
exports.SendCreditNoteMail = SendCreditNoteMail = __decorate([
    (0, common_1.Injectable)(),
    __param(7, (0, common_1.Inject)(CreditNote_1.CreditNote.name)),
    __param(8, (0, bullmq_1.InjectQueue)(CreditNotes_types_1.SendCreditNoteMailQueue)),
    __metadata("design:paramtypes", [GetCreditNotePdf_serivce_1.GetCreditNotePdf,
        GetCreditNote_service_1.GetCreditNoteService,
        ContactMailNotification_1.ContactMailNotification,
        GetCreditNoteMailTemplate_service_1.GetCreditNoteMailTemplateService,
        event_emitter_1.EventEmitter2,
        MailTransporter_service_1.MailTransporter,
        TenancyContext_service_1.TenancyContext, Function, bullmq_2.Queue])
], SendCreditNoteMail);
//# sourceMappingURL=SendCreditNoteMail.js.map