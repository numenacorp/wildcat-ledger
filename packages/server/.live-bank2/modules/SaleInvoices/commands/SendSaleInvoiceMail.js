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
exports.SendSaleInvoiceMail = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("bullmq");
const bullmq_2 = require("@nestjs/bullmq");
const SaleInvoicePdf_service_1 = require("../queries/SaleInvoicePdf.service");
const SendInvoiceInvoiceMailCommon_service_1 = require("./SendInvoiceInvoiceMailCommon.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const utils_1 = require("../../MailNotification/utils");
const Mail_1 = require("../../Mail/Mail");
const MailTransporter_service_1 = require("../../Mail/MailTransporter.service");
const constants_1 = require("../constants");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
let SendSaleInvoiceMail = class SendSaleInvoiceMail {
    constructor(invoicePdf, invoiceMail, eventEmitter, mailTransporter, tenancyContect, sendInvoiceQueue) {
        this.invoicePdf = invoicePdf;
        this.invoiceMail = invoiceMail;
        this.eventEmitter = eventEmitter;
        this.mailTransporter = mailTransporter;
        this.tenancyContect = tenancyContect;
        this.sendInvoiceQueue = sendInvoiceQueue;
    }
    async triggerMail(saleInvoiceId, messageOptions, jobOptions) {
        const tenant = await this.tenancyContect.getTenant();
        const user = await this.tenancyContect.getSystemUser();
        const organizationId = tenant.organizationId;
        const userId = user.id;
        const payload = {
            saleInvoiceId,
            messageOptions,
            userId,
            organizationId,
        };
        await this.sendInvoiceQueue.add(constants_1.SendSaleInvoiceMailJob, payload, jobOptions);
        await this.eventEmitter.emitAsync(events_1.events.saleInvoice.onPreMailSend, {
            saleInvoiceId,
            messageOptions,
        });
    }
    async getFormattedMailOptions(saleInvoiceId, messageOptions) {
        const defaultMessageOptions = await this.invoiceMail.getInvoiceMailOptions(saleInvoiceId);
        const parsedMessageOptions = (0, utils_1.mergeAndValidateMailOptions)(defaultMessageOptions, messageOptions);
        return this.invoiceMail.formatInvoiceMailOptions(saleInvoiceId, parsedMessageOptions);
    }
    async sendMail(saleInvoiceId, messageOptions) {
        const formattedMessageOptions = await this.getFormattedMailOptions(saleInvoiceId, messageOptions);
        const mail = new Mail_1.Mail()
            .setSubject(formattedMessageOptions.subject)
            .setTo(formattedMessageOptions.to)
            .setCC(formattedMessageOptions.cc)
            .setBCC(formattedMessageOptions.bcc)
            .setContent(formattedMessageOptions.message);
        if (formattedMessageOptions.attachInvoice) {
            const [invoicePdfBuffer, invoiceFilename] = await this.invoicePdf.getSaleInvoicePdf(saleInvoiceId);
            mail.setAttachments([
                { filename: `${invoiceFilename}.pdf`, content: invoicePdfBuffer },
            ]);
        }
        const eventPayload = {
            saleInvoiceId,
            messageOptions,
            formattedMessageOptions,
        };
        await this.eventEmitter.emitAsync(events_1.events.saleInvoice.onMailSend, eventPayload);
        try {
            await this.mailTransporter.send(mail);
        }
        catch (error) {
            console.error('Failed to send invoice mail:', error);
            throw error;
        }
        await this.eventEmitter.emitAsync(events_1.events.saleInvoice.onMailSent, eventPayload);
    }
};
exports.SendSaleInvoiceMail = SendSaleInvoiceMail;
exports.SendSaleInvoiceMail = SendSaleInvoiceMail = __decorate([
    (0, common_1.Injectable)(),
    __param(5, (0, bullmq_2.InjectQueue)(constants_1.SendSaleInvoiceQueue)),
    __metadata("design:paramtypes", [SaleInvoicePdf_service_1.SaleInvoicePdf,
        SendInvoiceInvoiceMailCommon_service_1.SendSaleInvoiceMailCommon,
        event_emitter_1.EventEmitter2,
        MailTransporter_service_1.MailTransporter,
        TenancyContext_service_1.TenancyContext,
        bullmq_1.Queue])
], SendSaleInvoiceMail);
//# sourceMappingURL=SendSaleInvoiceMail.js.map