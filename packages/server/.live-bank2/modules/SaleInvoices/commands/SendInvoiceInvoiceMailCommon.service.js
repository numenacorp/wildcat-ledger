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
exports.SendSaleInvoiceMailCommon = void 0;
const GetSaleInvoice_service_1 = require("../queries/GetSaleInvoice.service");
const constants_1 = require("../constants");
const GetInvoicePaymentMail_service_1 = require("../queries/GetInvoicePaymentMail.service");
const GenerateInvoicePaymentLink_service_1 = require("./GenerateInvoicePaymentLink.service");
const common_1 = require("@nestjs/common");
const SaleInvoice_1 = require("../models/SaleInvoice");
const ContactMailNotification_1 = require("../../MailNotification/ContactMailNotification");
let SendSaleInvoiceMailCommon = class SendSaleInvoiceMailCommon {
    constructor(getSaleInvoiceService, contactMailNotification, getInvoicePaymentMail, generatePaymentLinkService, saleInvoiceModel) {
        this.getSaleInvoiceService = getSaleInvoiceService;
        this.contactMailNotification = contactMailNotification;
        this.getInvoicePaymentMail = getInvoicePaymentMail;
        this.generatePaymentLinkService = generatePaymentLinkService;
        this.saleInvoiceModel = saleInvoiceModel;
        this.getInvoiceFormatterArgs = async (invoiceId) => {
            const invoice = await this.getSaleInvoiceService.getSaleInvoice(invoiceId);
            const commonArgs = await this.contactMailNotification.getCommonFormatArgs();
            return {
                ...commonArgs,
                'Customer Name': invoice.customer.displayName,
                'Invoice Number': invoice.invoiceNo,
                'Invoice Due Amount': invoice.dueAmountFormatted,
                'Invoice Due Date': invoice.dueDateFormatted,
                'Invoice Date': invoice.invoiceDateFormatted,
                'Invoice Amount': invoice.totalFormatted,
                'Overdue Days': invoice.overdueDays,
            };
        };
    }
    async getInvoiceMailOptions(invoiceId, defaultSubject = constants_1.DEFAULT_INVOICE_MAIL_SUBJECT, defaultMessage = constants_1.DEFAULT_INVOICE_MAIL_CONTENT) {
        const saleInvoice = await this.saleInvoiceModel()
            .query()
            .findById(invoiceId)
            .throwIfNotFound();
        const contactMailDefaultOptions = await this.contactMailNotification.getDefaultMailOptions(saleInvoice.customerId);
        const formatArgs = await this.getInvoiceFormatterArgs(invoiceId);
        return {
            ...contactMailDefaultOptions,
            subject: defaultSubject,
            message: defaultMessage,
            attachInvoice: true,
            formatArgs,
        };
    }
    async formatInvoiceMailOptions(invoiceId, mailOptions) {
        const formatterArgs = await this.getInvoiceFormatterArgs(invoiceId);
        const formattedOptions = await this.contactMailNotification.formatMailOptions(mailOptions, formatterArgs);
        const paymentLink = await this.generatePaymentLinkService.generatePaymentLink(invoiceId, 'public');
        const message = await this.getInvoicePaymentMail.getMailTemplate(invoiceId, {
            invoiceMessage: formattedOptions.message,
            preview: formattedOptions.message,
            viewInvoiceButtonUrl: paymentLink.link,
        });
        return { ...formattedOptions, message };
    }
};
exports.SendSaleInvoiceMailCommon = SendSaleInvoiceMailCommon;
exports.SendSaleInvoiceMailCommon = SendSaleInvoiceMailCommon = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, common_1.Inject)(SaleInvoice_1.SaleInvoice.name)),
    __metadata("design:paramtypes", [GetSaleInvoice_service_1.GetSaleInvoice,
        ContactMailNotification_1.ContactMailNotification,
        GetInvoicePaymentMail_service_1.GetInvoicePaymentMail,
        GenerateInvoicePaymentLink_service_1.GenerateShareLink, Function])
], SendSaleInvoiceMailCommon);
//# sourceMappingURL=SendInvoiceInvoiceMailCommon.service.js.map