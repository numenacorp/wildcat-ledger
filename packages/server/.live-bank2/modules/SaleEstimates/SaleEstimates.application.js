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
exports.SaleEstimatesApplication = void 0;
const common_1 = require("@nestjs/common");
const CreateSaleEstimate_service_1 = require("./commands/CreateSaleEstimate.service");
const EditSaleEstimate_service_1 = require("./commands/EditSaleEstimate.service");
const DeleteSaleEstimate_service_1 = require("./commands/DeleteSaleEstimate.service");
const GetSaleEstimate_service_1 = require("./queries/GetSaleEstimate.service");
const DeliverSaleEstimate_service_1 = require("./commands/DeliverSaleEstimate.service");
const ApproveSaleEstimate_service_1 = require("./commands/ApproveSaleEstimate.service");
const RejectSaleEstimate_service_1 = require("./commands/RejectSaleEstimate.service");
const SendSaleEstimateMail_1 = require("./commands/SendSaleEstimateMail");
const GetSaleEstimateState_service_1 = require("./queries/GetSaleEstimateState.service");
const GetSaleEstimates_service_1 = require("./queries/GetSaleEstimates.service");
const GetSaleEstimatePdf_1 = require("./queries/GetSaleEstimatePdf");
const GetSaleEstimateMailState_service_1 = require("./queries/GetSaleEstimateMailState.service");
const BulkDeleteSaleEstimates_service_1 = require("./BulkDeleteSaleEstimates.service");
const ValidateBulkDeleteSaleEstimates_service_1 = require("./ValidateBulkDeleteSaleEstimates.service");
const SaleEstimateSmsNotification_1 = require("./SaleEstimateSmsNotification");
let SaleEstimatesApplication = class SaleEstimatesApplication {
    constructor(createSaleEstimateService, editSaleEstimateService, deleteSaleEstimateService, getSaleEstimateService, getSaleEstimatesService, deliverSaleEstimateService, approveSaleEstimateService, rejectSaleEstimateService, sendEstimateMailService, getSaleEstimateStateService, saleEstimatesPdfService, getSaleEstimateMailStateService, saleEstimateSmsNotificationService, bulkDeleteSaleEstimatesService, validateBulkDeleteSaleEstimatesService) {
        this.createSaleEstimateService = createSaleEstimateService;
        this.editSaleEstimateService = editSaleEstimateService;
        this.deleteSaleEstimateService = deleteSaleEstimateService;
        this.getSaleEstimateService = getSaleEstimateService;
        this.getSaleEstimatesService = getSaleEstimatesService;
        this.deliverSaleEstimateService = deliverSaleEstimateService;
        this.approveSaleEstimateService = approveSaleEstimateService;
        this.rejectSaleEstimateService = rejectSaleEstimateService;
        this.sendEstimateMailService = sendEstimateMailService;
        this.getSaleEstimateStateService = getSaleEstimateStateService;
        this.saleEstimatesPdfService = saleEstimatesPdfService;
        this.getSaleEstimateMailStateService = getSaleEstimateMailStateService;
        this.saleEstimateSmsNotificationService = saleEstimateSmsNotificationService;
        this.bulkDeleteSaleEstimatesService = bulkDeleteSaleEstimatesService;
        this.validateBulkDeleteSaleEstimatesService = validateBulkDeleteSaleEstimatesService;
        this.notifySaleEstimateBySms = async (saleEstimateId) => {
            return this.saleEstimateSmsNotificationService.triggerSms(saleEstimateId);
        };
        this.getSaleEstimateSmsDetails = (saleEstimateId) => {
            return this.saleEstimateSmsNotificationService.getSmsDetails(saleEstimateId);
        };
    }
    createSaleEstimate(estimateDTO) {
        return this.createSaleEstimateService.createEstimate(estimateDTO);
    }
    editSaleEstimate(estimateId, estimateDTO) {
        return this.editSaleEstimateService.editEstimate(estimateId, estimateDTO);
    }
    deleteSaleEstimate(estimateId) {
        return this.deleteSaleEstimateService.deleteEstimate(estimateId);
    }
    bulkDeleteSaleEstimates(saleEstimateIds, options) {
        return this.bulkDeleteSaleEstimatesService.bulkDeleteSaleEstimates(saleEstimateIds, options);
    }
    validateBulkDeleteSaleEstimates(saleEstimateIds) {
        return this.validateBulkDeleteSaleEstimatesService.validateBulkDeleteSaleEstimates(saleEstimateIds);
    }
    getSaleEstimate(estimateId) {
        return this.getSaleEstimateService.getEstimate(estimateId);
    }
    getSaleEstimates(filterDTO) {
        return this.getSaleEstimatesService.getEstimates(filterDTO);
    }
    deliverSaleEstimate(saleEstimateId) {
        return this.deliverSaleEstimateService.deliverSaleEstimate(saleEstimateId);
    }
    approveSaleEstimate(saleEstimateId) {
        return this.approveSaleEstimateService.approveSaleEstimate(saleEstimateId);
    }
    async rejectSaleEstimate(saleEstimateId) {
        return this.rejectSaleEstimateService.rejectSaleEstimate(saleEstimateId);
    }
    getSaleEstimatePdf(saleEstimateId) {
        return this.saleEstimatesPdfService.getSaleEstimatePdf(saleEstimateId);
    }
    sendSaleEstimateMail(saleEstimateId, saleEstimateMailOpts) {
        return this.sendEstimateMailService.triggerMail(saleEstimateId, saleEstimateMailOpts);
    }
    getSaleEstimateMail(saleEstimateId) {
        return this.sendEstimateMailService.getMailOptions(saleEstimateId);
    }
    getSaleEstimateState() {
        return this.getSaleEstimateStateService.getSaleEstimateState();
    }
    getSaleEstimateMailState(saleEstimateId) {
        return this.getSaleEstimateMailStateService.getEstimateMailState(saleEstimateId);
    }
    getSaleEstimateHtml(saleEstimateId) {
        return this.saleEstimatesPdfService.saleEstimateHtml(saleEstimateId);
    }
};
exports.SaleEstimatesApplication = SaleEstimatesApplication;
exports.SaleEstimatesApplication = SaleEstimatesApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreateSaleEstimate_service_1.CreateSaleEstimate,
        EditSaleEstimate_service_1.EditSaleEstimate,
        DeleteSaleEstimate_service_1.DeleteSaleEstimate,
        GetSaleEstimate_service_1.GetSaleEstimate,
        GetSaleEstimates_service_1.GetSaleEstimatesService,
        DeliverSaleEstimate_service_1.DeliverSaleEstimateService,
        ApproveSaleEstimate_service_1.ApproveSaleEstimateService,
        RejectSaleEstimate_service_1.RejectSaleEstimateService,
        SendSaleEstimateMail_1.SendSaleEstimateMail,
        GetSaleEstimateState_service_1.GetSaleEstimateState,
        GetSaleEstimatePdf_1.GetSaleEstimatePdf,
        GetSaleEstimateMailState_service_1.GetSaleEstimateMailStateService,
        SaleEstimateSmsNotification_1.SaleEstimateSmsNotification,
        BulkDeleteSaleEstimates_service_1.BulkDeleteSaleEstimatesService,
        ValidateBulkDeleteSaleEstimates_service_1.ValidateBulkDeleteSaleEstimatesService])
], SaleEstimatesApplication);
//# sourceMappingURL=SaleEstimates.application.js.map