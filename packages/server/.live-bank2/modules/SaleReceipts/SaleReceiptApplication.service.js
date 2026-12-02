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
exports.SaleReceiptApplication = void 0;
const common_1 = require("@nestjs/common");
const CreateSaleReceipt_service_1 = require("./commands/CreateSaleReceipt.service");
const GetSaleReceiptState_service_1 = require("./queries/GetSaleReceiptState.service");
const SaleReceiptsPdf_service_1 = require("./queries/SaleReceiptsPdf.service");
const CloseSaleReceipt_service_1 = require("./commands/CloseSaleReceipt.service");
const DeleteSaleReceipt_service_1 = require("./commands/DeleteSaleReceipt.service");
const GetSaleReceipt_service_1 = require("./queries/GetSaleReceipt.service");
const EditSaleReceipt_service_1 = require("./commands/EditSaleReceipt.service");
const GetSaleReceipts_service_1 = require("./queries/GetSaleReceipts.service");
const SaleReceiptMailNotification_1 = require("./commands/SaleReceiptMailNotification");
const GetSaleReceiptMailState_service_1 = require("./queries/GetSaleReceiptMailState.service");
const SaleReceiptSmsNotification_1 = require("./SaleReceiptSmsNotification");
const BulkDeleteSaleReceipts_service_1 = require("./BulkDeleteSaleReceipts.service");
const ValidateBulkDeleteSaleReceipts_service_1 = require("./ValidateBulkDeleteSaleReceipts.service");
let SaleReceiptApplication = class SaleReceiptApplication {
    constructor(createSaleReceiptService, editSaleReceiptService, getSaleReceiptService, deleteSaleReceiptService, getSaleReceiptsService, closeSaleReceiptService, getSaleReceiptPdfService, getSaleReceiptStateService, saleReceiptNotifyByMailService, getSaleReceiptMailStateService, saleReceiptSmsNotificationService, bulkDeleteSaleReceiptsService, validateBulkDeleteSaleReceiptsService) {
        this.createSaleReceiptService = createSaleReceiptService;
        this.editSaleReceiptService = editSaleReceiptService;
        this.getSaleReceiptService = getSaleReceiptService;
        this.deleteSaleReceiptService = deleteSaleReceiptService;
        this.getSaleReceiptsService = getSaleReceiptsService;
        this.closeSaleReceiptService = closeSaleReceiptService;
        this.getSaleReceiptPdfService = getSaleReceiptPdfService;
        this.getSaleReceiptStateService = getSaleReceiptStateService;
        this.saleReceiptNotifyByMailService = saleReceiptNotifyByMailService;
        this.getSaleReceiptMailStateService = getSaleReceiptMailStateService;
        this.saleReceiptSmsNotificationService = saleReceiptSmsNotificationService;
        this.bulkDeleteSaleReceiptsService = bulkDeleteSaleReceiptsService;
        this.validateBulkDeleteSaleReceiptsService = validateBulkDeleteSaleReceiptsService;
    }
    async createSaleReceipt(saleReceiptDTO, trx) {
        return this.createSaleReceiptService.createSaleReceipt(saleReceiptDTO, trx);
    }
    async editSaleReceipt(saleReceiptId, saleReceiptDTO) {
        return this.editSaleReceiptService.editSaleReceipt(saleReceiptId, saleReceiptDTO);
    }
    async getSaleReceipt(saleReceiptId) {
        return this.getSaleReceiptService.getSaleReceipt(saleReceiptId);
    }
    async deleteSaleReceipt(saleReceiptId) {
        return this.deleteSaleReceiptService.deleteSaleReceipt(saleReceiptId);
    }
    async bulkDeleteSaleReceipts(saleReceiptIds, options) {
        return this.bulkDeleteSaleReceiptsService.bulkDeleteSaleReceipts(saleReceiptIds, options);
    }
    async validateBulkDeleteSaleReceipts(saleReceiptIds) {
        return this.validateBulkDeleteSaleReceiptsService.validateBulkDeleteSaleReceipts(saleReceiptIds);
    }
    async getSaleReceipts(filterDTO) {
        return this.getSaleReceiptsService.getSaleReceipts(filterDTO);
    }
    async closeSaleReceipt(saleReceiptId) {
        return this.closeSaleReceiptService.closeSaleReceipt(saleReceiptId);
    }
    notifySaleReceiptBySms(saleReceiptId) {
        return this.saleReceiptSmsNotificationService.triggerSms(saleReceiptId);
    }
    getSaleReceiptSmsDetails(saleReceiptId) {
        return this.saleReceiptSmsNotificationService.getSmsDetails(saleReceiptId);
    }
    getSaleReceiptPdf(saleReceiptId) {
        return this.getSaleReceiptPdfService.saleReceiptPdf(saleReceiptId);
    }
    sendSaleReceiptMail(saleReceiptId, messageOpts) {
        return this.saleReceiptNotifyByMailService.triggerMail(saleReceiptId, messageOpts);
    }
    getSaleReceiptState() {
        return this.getSaleReceiptStateService.getSaleReceiptState();
    }
    getSaleReceiptHtml(saleReceiptId) {
        return this.getSaleReceiptPdfService.saleReceiptHtml(saleReceiptId);
    }
    getSaleReceiptMail(saleReceiptId) {
        return this.getSaleReceiptMailStateService.getMailState(saleReceiptId);
    }
};
exports.SaleReceiptApplication = SaleReceiptApplication;
exports.SaleReceiptApplication = SaleReceiptApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreateSaleReceipt_service_1.CreateSaleReceipt,
        EditSaleReceipt_service_1.EditSaleReceipt,
        GetSaleReceipt_service_1.GetSaleReceipt,
        DeleteSaleReceipt_service_1.DeleteSaleReceipt,
        GetSaleReceipts_service_1.GetSaleReceiptsService,
        CloseSaleReceipt_service_1.CloseSaleReceipt,
        SaleReceiptsPdf_service_1.SaleReceiptsPdfService,
        GetSaleReceiptState_service_1.GetSaleReceiptState,
        SaleReceiptMailNotification_1.SaleReceiptMailNotification,
        GetSaleReceiptMailState_service_1.GetSaleReceiptMailStateService,
        SaleReceiptSmsNotification_1.SaleReceiptSmsNotification,
        BulkDeleteSaleReceipts_service_1.BulkDeleteSaleReceiptsService,
        ValidateBulkDeleteSaleReceipts_service_1.ValidateBulkDeleteSaleReceiptsService])
], SaleReceiptApplication);
//# sourceMappingURL=SaleReceiptApplication.service.js.map