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
Object.defineProperty(exports, "__esModule", { value: true });
exports.SaleInvoiceApplication = void 0;
const common_1 = require("@nestjs/common");
const CreateSaleInvoice_service_1 = require("./commands/CreateSaleInvoice.service");
const DeleteSaleInvoice_service_1 = require("./commands/DeleteSaleInvoice.service");
const GetSaleInvoice_service_1 = require("./queries/GetSaleInvoice.service");
const EditSaleInvoice_service_1 = require("./commands/EditSaleInvoice.service");
const DeliverSaleInvoice_service_1 = require("./commands/DeliverSaleInvoice.service");
const GetSaleInvoicesPayable_service_1 = require("./queries/GetSaleInvoicesPayable.service");
const WriteoffSaleInvoice_service_1 = require("./commands/WriteoffSaleInvoice.service");
const SaleInvoicePdf_service_1 = require("./queries/SaleInvoicePdf.service");
const GetInvoicePayments_service_1 = require("./queries/GetInvoicePayments.service");
const GetSaleInvoiceState_service_1 = require("./queries/GetSaleInvoiceState.service");
const GetSaleInvoiceMailState_service_1 = require("./queries/GetSaleInvoiceMailState.service");
const GetSaleInvoices_1 = require("./queries/GetSaleInvoices");
const SendSaleInvoiceMail_1 = require("./commands/SendSaleInvoiceMail");
const SaleInvoiceSmsNotification_1 = require("./SaleInvoiceSmsNotification");
const GenerateInvoicePaymentLink_service_1 = require("./commands/GenerateInvoicePaymentLink.service");
const BulkDeleteSaleInvoices_service_1 = require("./BulkDeleteSaleInvoices.service");
const ValidateBulkDeleteSaleInvoices_service_1 = require("./ValidateBulkDeleteSaleInvoices.service");
let SaleInvoiceApplication = class SaleInvoiceApplication {
    constructor(createSaleInvoiceService, deleteSaleInvoiceService, getSaleInvoiceService, getSaleInvoicesService, editSaleInvoiceService, deliverSaleInvoiceService, getReceivableSaleInvoicesService, writeoffInvoiceService, getInvoicePaymentsService, pdfSaleInvoiceService, getSaleInvoiceStateService, sendSaleInvoiceMailService, getSaleInvoiceMailStateService, generateShareLinkService, saleInvoiceSmsNotificationService, bulkDeleteSaleInvoicesService, validateBulkDeleteSaleInvoicesService) {
        this.createSaleInvoiceService = createSaleInvoiceService;
        this.deleteSaleInvoiceService = deleteSaleInvoiceService;
        this.getSaleInvoiceService = getSaleInvoiceService;
        this.getSaleInvoicesService = getSaleInvoicesService;
        this.editSaleInvoiceService = editSaleInvoiceService;
        this.deliverSaleInvoiceService = deliverSaleInvoiceService;
        this.getReceivableSaleInvoicesService = getReceivableSaleInvoicesService;
        this.writeoffInvoiceService = writeoffInvoiceService;
        this.getInvoicePaymentsService = getInvoicePaymentsService;
        this.pdfSaleInvoiceService = pdfSaleInvoiceService;
        this.getSaleInvoiceStateService = getSaleInvoiceStateService;
        this.sendSaleInvoiceMailService = sendSaleInvoiceMailService;
        this.getSaleInvoiceMailStateService = getSaleInvoiceMailStateService;
        this.generateShareLinkService = generateShareLinkService;
        this.saleInvoiceSmsNotificationService = saleInvoiceSmsNotificationService;
        this.bulkDeleteSaleInvoicesService = bulkDeleteSaleInvoicesService;
        this.validateBulkDeleteSaleInvoicesService = validateBulkDeleteSaleInvoicesService;
        this.getInvoicePayments = async (invoiceId) => {
            return this.getInvoicePaymentsService.getInvoicePayments(invoiceId);
        };
    }
    createSaleInvoice(saleInvoiceDTO) {
        return this.createSaleInvoiceService.createSaleInvoice(saleInvoiceDTO);
    }
    editSaleInvoice(saleInvoiceId, saleInvoiceDTO) {
        return this.editSaleInvoiceService.editSaleInvoice(saleInvoiceId, saleInvoiceDTO);
    }
    deleteSaleInvoice(saleInvoiceId) {
        return this.deleteSaleInvoiceService.deleteSaleInvoice(saleInvoiceId);
    }
    bulkDeleteSaleInvoices(saleInvoiceIds, options) {
        return this.bulkDeleteSaleInvoicesService.bulkDeleteSaleInvoices(saleInvoiceIds, options);
    }
    validateBulkDeleteSaleInvoices(saleInvoiceIds) {
        return this.validateBulkDeleteSaleInvoicesService.validateBulkDeleteSaleInvoices(saleInvoiceIds);
    }
    getSaleInvoices(filterDTO) {
        return this.getSaleInvoicesService.getSaleInvoices(filterDTO);
    }
    getSaleInvoice(saleInvoiceId) {
        return this.getSaleInvoiceService.getSaleInvoice(saleInvoiceId);
    }
    getSaleInvoiceState() {
        return this.getSaleInvoiceStateService.getSaleInvoiceState();
    }
    deliverSaleInvoice(saleInvoiceId) {
        return this.deliverSaleInvoiceService.deliverSaleInvoice(saleInvoiceId);
    }
    getReceivableSaleInvoices(customerId) {
        return this.getReceivableSaleInvoicesService.getPayableInvoices(customerId);
    }
    async writeOff(saleInvoiceId, writeoffDTO) {
        return this.writeoffInvoiceService.writeOff(saleInvoiceId, writeoffDTO);
    }
    cancelWrittenoff(saleInvoiceId) {
        return this.writeoffInvoiceService.cancelWrittenoff(saleInvoiceId);
    }
    saleInvoicePdf(saleInvoiceId) {
        return this.pdfSaleInvoiceService.getSaleInvoicePdf(saleInvoiceId);
    }
    saleInvoiceHtml(saleInvoiceId) {
        return this.pdfSaleInvoiceService.getSaleInvoiceHtml(saleInvoiceId);
    }
    sendSaleInvoiceMail(saleInvoiceId, messageDTO) {
        return this.sendSaleInvoiceMailService.triggerMail(saleInvoiceId, messageDTO);
    }
    getSaleInvoiceMailState(saleInvoiceid) {
        return this.getSaleInvoiceMailStateService.getInvoiceMailState(saleInvoiceid);
    }
    notifySaleInvoiceBySms(saleInvoiceId, smsOptions) {
        const notificationKey = smsOptions?.notificationKey ||
            smsOptions?.notification_key ||
            'details';
        return this.saleInvoiceSmsNotificationService.triggerSms(saleInvoiceId, notificationKey);
    }
    getSaleInvoiceSmsDetails(saleInvoiceId, smsOptions) {
        const notificationKey = smsOptions?.notificationKey ||
            smsOptions?.notification_key ||
            'details';
        return this.saleInvoiceSmsNotificationService.getSmsDetails(saleInvoiceId, notificationKey);
    }
    generateSaleInvoiceSharableLink(saleInvoiceId, publicity = 'private', expiryTime = '') {
        return this.generateShareLinkService.generatePaymentLink(saleInvoiceId, publicity, expiryTime);
    }
};
exports.SaleInvoiceApplication = SaleInvoiceApplication;
exports.SaleInvoiceApplication = SaleInvoiceApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreateSaleInvoice_service_1.CreateSaleInvoice,
        DeleteSaleInvoice_service_1.DeleteSaleInvoice,
        GetSaleInvoice_service_1.GetSaleInvoice,
        GetSaleInvoices_1.GetSaleInvoicesService,
        EditSaleInvoice_service_1.EditSaleInvoice,
        DeliverSaleInvoice_service_1.DeliverSaleInvoice,
        GetSaleInvoicesPayable_service_1.GetSaleInvoicesPayable,
        WriteoffSaleInvoice_service_1.WriteoffSaleInvoice,
        GetInvoicePayments_service_1.GetInvoicePaymentsService,
        SaleInvoicePdf_service_1.SaleInvoicePdf,
        GetSaleInvoiceState_service_1.GetSaleInvoiceState,
        SendSaleInvoiceMail_1.SendSaleInvoiceMail,
        GetSaleInvoiceMailState_service_1.GetSaleInvoiceMailState,
        GenerateInvoicePaymentLink_service_1.GenerateShareLink,
        SaleInvoiceSmsNotification_1.SaleInvoiceSmsNotification,
        BulkDeleteSaleInvoices_service_1.BulkDeleteSaleInvoicesService,
        ValidateBulkDeleteSaleInvoices_service_1.ValidateBulkDeleteSaleInvoicesService])
], SaleInvoiceApplication);
//# sourceMappingURL=SaleInvoices.application.js.map