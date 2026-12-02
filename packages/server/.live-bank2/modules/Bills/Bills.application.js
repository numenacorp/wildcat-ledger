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
exports.BillsApplication = void 0;
const CreateBill_service_1 = require("./commands/CreateBill.service");
const EditBill_service_1 = require("./commands/EditBill.service");
const GetBill_1 = require("./queries/GetBill");
const DeleteBill_service_1 = require("./commands/DeleteBill.service");
const GetDueBills_service_1 = require("./queries/GetDueBills.service");
const OpenBill_service_1 = require("./commands/OpenBill.service");
const common_1 = require("@nestjs/common");
const GetBills_service_1 = require("./queries/GetBills.service");
const GetBillPayments_1 = require("./queries/GetBillPayments");
const BulkDeleteBills_service_1 = require("./BulkDeleteBills.service");
const ValidateBulkDeleteBills_service_1 = require("./ValidateBulkDeleteBills.service");
let BillsApplication = class BillsApplication {
    constructor(createBillService, editBillService, getBillService, deleteBillService, getDueBillsService, openBillService, getBillsService, getBillPaymentTransactionsService, bulkDeleteBillsService, validateBulkDeleteBillsService) {
        this.createBillService = createBillService;
        this.editBillService = editBillService;
        this.getBillService = getBillService;
        this.deleteBillService = deleteBillService;
        this.getDueBillsService = getDueBillsService;
        this.openBillService = openBillService;
        this.getBillsService = getBillsService;
        this.getBillPaymentTransactionsService = getBillPaymentTransactionsService;
        this.bulkDeleteBillsService = bulkDeleteBillsService;
        this.validateBulkDeleteBillsService = validateBulkDeleteBillsService;
    }
    createBill(billDTO) {
        return this.createBillService.createBill(billDTO);
    }
    editBill(billId, billDTO) {
        return this.editBillService.editBill(billId, billDTO);
    }
    deleteBill(billId) {
        return this.deleteBillService.deleteBill(billId);
    }
    bulkDeleteBills(billIds, options) {
        return this.bulkDeleteBillsService.bulkDeleteBills(billIds, options);
    }
    validateBulkDeleteBills(billIds) {
        return this.validateBulkDeleteBillsService.validateBulkDeleteBills(billIds);
    }
    getBills(filterDTO) {
        return this.getBillsService.getBills(filterDTO);
    }
    getBill(billId) {
        return this.getBillService.getBill(billId);
    }
    openBill(billId) {
        return this.openBillService.openBill(billId);
    }
    getDueBills(vendorId) {
        return this.getDueBillsService.getDueBills(vendorId);
    }
    getBillPaymentTransactions(billId) {
        return this.getBillPaymentTransactionsService.getBillPaymentTransactions(billId);
    }
};
exports.BillsApplication = BillsApplication;
exports.BillsApplication = BillsApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreateBill_service_1.CreateBill,
        EditBill_service_1.EditBillService,
        GetBill_1.GetBill,
        DeleteBill_service_1.DeleteBill,
        GetDueBills_service_1.GetDueBills,
        OpenBill_service_1.OpenBillService,
        GetBills_service_1.GetBillsService,
        GetBillPayments_1.GetBillPaymentTransactionsService,
        BulkDeleteBills_service_1.BulkDeleteBillsService,
        ValidateBulkDeleteBills_service_1.ValidateBulkDeleteBillsService])
], BillsApplication);
//# sourceMappingURL=Bills.application.js.map