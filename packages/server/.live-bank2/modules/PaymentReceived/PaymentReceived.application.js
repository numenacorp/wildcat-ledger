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
exports.PaymentReceivesApplication = void 0;
const common_1 = require("@nestjs/common");
const CreatePaymentReceived_serivce_1 = require("./commands/CreatePaymentReceived.serivce");
const EditPaymentReceived_service_1 = require("./commands/EditPaymentReceived.service");
const DeletePaymentReceived_service_1 = require("./commands/DeletePaymentReceived.service");
const GetPaymentReceived_service_1 = require("./queries/GetPaymentReceived.service");
const GetPaymentReceivedInvoices_service_1 = require("./queries/GetPaymentReceivedInvoices.service");
const GetPaymentReceivedPdf_service_1 = require("./queries/GetPaymentReceivedPdf.service");
const GetPaymentReceivedState_service_1 = require("./queries/GetPaymentReceivedState.service");
const GetPaymentsReceived_service_1 = require("./queries/GetPaymentsReceived.service");
const PaymentReceivedMailNotification_1 = require("./commands/PaymentReceivedMailNotification");
const PaymentsReceivedPages_service_1 = require("./queries/PaymentsReceivedPages.service");
const PaymentReceivedSmsNotification_1 = require("./PaymentReceivedSmsNotification");
const GetPaymentReceivedMailState_service_1 = require("./queries/GetPaymentReceivedMailState.service");
const BulkDeletePaymentReceived_service_1 = require("./BulkDeletePaymentReceived.service");
const ValidateBulkDeletePaymentReceived_service_1 = require("./ValidateBulkDeletePaymentReceived.service");
let PaymentReceivesApplication = class PaymentReceivesApplication {
    constructor(createPaymentReceivedService, editPaymentReceivedService, deletePaymentReceivedService, getPaymentsReceivedService, getPaymentReceivedService, getPaymentReceiveInvoicesService, sendPaymentReceiveMailNotification, getPaymentReceivedMailStateService, getPaymentReceivePdfService, getPaymentReceivedStateService, paymentsReceivedPagesService, paymentReceivedSmsNotificationService, bulkDeletePaymentReceivedService, validateBulkDeletePaymentReceivedService) {
        this.createPaymentReceivedService = createPaymentReceivedService;
        this.editPaymentReceivedService = editPaymentReceivedService;
        this.deletePaymentReceivedService = deletePaymentReceivedService;
        this.getPaymentsReceivedService = getPaymentsReceivedService;
        this.getPaymentReceivedService = getPaymentReceivedService;
        this.getPaymentReceiveInvoicesService = getPaymentReceiveInvoicesService;
        this.sendPaymentReceiveMailNotification = sendPaymentReceiveMailNotification;
        this.getPaymentReceivedMailStateService = getPaymentReceivedMailStateService;
        this.getPaymentReceivePdfService = getPaymentReceivePdfService;
        this.getPaymentReceivedStateService = getPaymentReceivedStateService;
        this.paymentsReceivedPagesService = paymentsReceivedPagesService;
        this.paymentReceivedSmsNotificationService = paymentReceivedSmsNotificationService;
        this.bulkDeletePaymentReceivedService = bulkDeletePaymentReceivedService;
        this.validateBulkDeletePaymentReceivedService = validateBulkDeletePaymentReceivedService;
    }
    createPaymentReceived(paymentReceiveDTO) {
        return this.createPaymentReceivedService.createPaymentReceived(paymentReceiveDTO);
    }
    editPaymentReceive(paymentReceiveId, paymentReceiveDTO) {
        return this.editPaymentReceivedService.editPaymentReceive(paymentReceiveId, paymentReceiveDTO);
    }
    deletePaymentReceive(paymentReceiveId) {
        return this.deletePaymentReceivedService.deletePaymentReceive(paymentReceiveId);
    }
    bulkDeletePaymentReceives(paymentReceiveIds, options) {
        return this.bulkDeletePaymentReceivedService.bulkDeletePaymentReceived(paymentReceiveIds, options);
    }
    validateBulkDeletePaymentReceives(paymentReceiveIds) {
        return this.validateBulkDeletePaymentReceivedService.validateBulkDeletePaymentReceived(paymentReceiveIds);
    }
    async getPaymentsReceived(filterDTO) {
        return this.getPaymentsReceivedService.getPaymentReceives(filterDTO);
    }
    async getPaymentReceive(paymentReceiveId) {
        return this.getPaymentReceivedService.getPaymentReceive(paymentReceiveId);
    }
    getPaymentReceiveInvoices(paymentReceiveId) {
        return this.getPaymentReceiveInvoicesService.getPaymentReceiveInvoices(paymentReceiveId);
    }
    notifyPaymentByMail(paymentReceiveId, messageOpts) {
        return this.sendPaymentReceiveMailNotification.triggerMail(paymentReceiveId, messageOpts);
    }
    getPaymentMailOptions(paymentReceiveId) {
        return this.getPaymentReceivedMailStateService.getMailOptions(paymentReceiveId);
    }
    getPaymentReceivePdf(paymentReceiveId) {
        return this.getPaymentReceivePdfService.getPaymentReceivePdf(paymentReceiveId);
    }
    getPaymentReceivedHtml(paymentReceivedId) {
        return this.getPaymentReceivePdfService.getPaymentReceivedHtml(paymentReceivedId);
    }
    getPaymentReceivedState() {
        return this.getPaymentReceivedStateService.getPaymentReceivedState();
    }
    notifyPaymentReceiveBySms(paymentReceiveId) {
        return this.paymentReceivedSmsNotificationService.triggerSms(paymentReceiveId);
    }
    getPaymentReceiveSmsDetails(paymentReceiveId) {
        return this.paymentReceivedSmsNotificationService.getSmsDetails(paymentReceiveId);
    }
    getPaymentReceivedEditPage(paymentReceiveId) {
        return this.paymentsReceivedPagesService.getPaymentReceiveEditPage(paymentReceiveId);
    }
};
exports.PaymentReceivesApplication = PaymentReceivesApplication;
exports.PaymentReceivesApplication = PaymentReceivesApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreatePaymentReceived_serivce_1.CreatePaymentReceivedService,
        EditPaymentReceived_service_1.EditPaymentReceivedService,
        DeletePaymentReceived_service_1.DeletePaymentReceivedService,
        GetPaymentsReceived_service_1.GetPaymentsReceivedService,
        GetPaymentReceived_service_1.GetPaymentReceivedService,
        GetPaymentReceivedInvoices_service_1.GetPaymentReceivedInvoices,
        PaymentReceivedMailNotification_1.SendPaymentReceiveMailNotification,
        GetPaymentReceivedMailState_service_1.GetPaymentReceivedMailState,
        GetPaymentReceivedPdf_service_1.GetPaymentReceivedPdfService,
        GetPaymentReceivedState_service_1.GetPaymentReceivedStateService,
        PaymentsReceivedPages_service_1.PaymentsReceivedPagesService,
        PaymentReceivedSmsNotification_1.PaymentReceivedSmsNotification,
        BulkDeletePaymentReceived_service_1.BulkDeletePaymentReceivedService,
        ValidateBulkDeletePaymentReceived_service_1.ValidateBulkDeletePaymentReceivedService])
], PaymentReceivesApplication);
//# sourceMappingURL=PaymentReceived.application.js.map