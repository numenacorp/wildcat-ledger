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
exports.BillPaymentsApplication = void 0;
const common_1 = require("@nestjs/common");
const CreateBillPayment_service_1 = require("./commands/CreateBillPayment.service");
const DeleteBillPayment_service_1 = require("./commands/DeleteBillPayment.service");
const EditBillPayment_service_1 = require("./commands/EditBillPayment.service");
const GetBillPayment_service_1 = require("./queries/GetBillPayment.service");
const GetPaymentBills_service_1 = require("./queries/GetPaymentBills.service");
const GetBillPayments_service_1 = require("./queries/GetBillPayments.service");
const BulkDeleteBillPayments_service_1 = require("./BulkDeleteBillPayments.service");
const ValidateBulkDeleteBillPayments_service_1 = require("./ValidateBulkDeleteBillPayments.service");
let BillPaymentsApplication = class BillPaymentsApplication {
    constructor(createBillPaymentService, editBillPaymentService, deleteBillPaymentService, getBillPaymentService, getPaymentBillsService, getBillPaymentsService, bulkDeleteBillPaymentsService, validateBulkDeleteBillPaymentsService) {
        this.createBillPaymentService = createBillPaymentService;
        this.editBillPaymentService = editBillPaymentService;
        this.deleteBillPaymentService = deleteBillPaymentService;
        this.getBillPaymentService = getBillPaymentService;
        this.getPaymentBillsService = getPaymentBillsService;
        this.getBillPaymentsService = getBillPaymentsService;
        this.bulkDeleteBillPaymentsService = bulkDeleteBillPaymentsService;
        this.validateBulkDeleteBillPaymentsService = validateBulkDeleteBillPaymentsService;
    }
    createBillPayment(billPaymentDTO) {
        return this.createBillPaymentService.createBillPayment(billPaymentDTO);
    }
    deleteBillPayment(billPaymentId) {
        return this.deleteBillPaymentService.deleteBillPayment(billPaymentId);
    }
    bulkDeleteBillPayments(billPaymentIds, options) {
        return this.bulkDeleteBillPaymentsService.bulkDeleteBillPayments(billPaymentIds, options);
    }
    validateBulkDeleteBillPayments(billPaymentIds) {
        return this.validateBulkDeleteBillPaymentsService.validateBulkDeleteBillPayments(billPaymentIds);
    }
    editBillPayment(billPaymentId, billPaymentDTO) {
        return this.editBillPaymentService.editBillPayment(billPaymentId, billPaymentDTO);
    }
    getBillPayments(filterDTO) {
        return this.getBillPaymentsService.getBillPayments(filterDTO);
    }
    getBillPayment(billPyamentId) {
        return this.getBillPaymentService.getBillPayment(billPyamentId);
    }
    getPaymentBills(billPaymentId) {
        return this.getPaymentBillsService.getPaymentBills(billPaymentId);
    }
};
exports.BillPaymentsApplication = BillPaymentsApplication;
exports.BillPaymentsApplication = BillPaymentsApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreateBillPayment_service_1.CreateBillPaymentService,
        EditBillPayment_service_1.EditBillPayment,
        DeleteBillPayment_service_1.DeleteBillPayment,
        GetBillPayment_service_1.GetBillPayment,
        GetPaymentBills_service_1.GetPaymentBills,
        GetBillPayments_service_1.GetBillPaymentsService,
        BulkDeleteBillPayments_service_1.BulkDeleteBillPaymentsService,
        ValidateBulkDeleteBillPayments_service_1.ValidateBulkDeleteBillPaymentsService])
], BillPaymentsApplication);
//# sourceMappingURL=BillPaymentsApplication.service.js.map