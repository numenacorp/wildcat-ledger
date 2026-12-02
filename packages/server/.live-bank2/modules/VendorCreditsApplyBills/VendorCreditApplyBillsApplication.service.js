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
exports.VendorCreditApplyBillsApplicationService = void 0;
const common_1 = require("@nestjs/common");
const ApplyVendorCreditToBills_service_1 = require("./command/ApplyVendorCreditToBills.service");
const DeleteApplyVendorCreditToBill_service_1 = require("./command/DeleteApplyVendorCreditToBill.service");
const GetAppliedBillsToVendorCredit_service_1 = require("./queries/GetAppliedBillsToVendorCredit.service");
const GetVendorCreditToApplyBills_service_1 = require("./queries/GetVendorCreditToApplyBills.service");
let VendorCreditApplyBillsApplicationService = class VendorCreditApplyBillsApplicationService {
    constructor(applyVendorCreditToBillsService, deleteApplyVendorCreditToBillService, getVendorCreditToApplyBillsService, getAppliedBillsToVendorCreditService) {
        this.applyVendorCreditToBillsService = applyVendorCreditToBillsService;
        this.deleteApplyVendorCreditToBillService = deleteApplyVendorCreditToBillService;
        this.getVendorCreditToApplyBillsService = getVendorCreditToApplyBillsService;
        this.getAppliedBillsToVendorCreditService = getAppliedBillsToVendorCreditService;
    }
    async getVendorCreditToApplyBills(vendorCreditId) {
        return this.getVendorCreditToApplyBillsService.getCreditToApplyBills(vendorCreditId);
    }
    async applyVendorCreditToBills(vendorCreditId, applyCreditToBillsDTO) {
        return this.applyVendorCreditToBillsService.applyVendorCreditToBills(vendorCreditId, applyCreditToBillsDTO);
    }
    async deleteAppliedBillToVendorCredit(vendorCreditAppliedBillId) {
        return this.deleteApplyVendorCreditToBillService.deleteApplyVendorCreditToBills(vendorCreditAppliedBillId);
    }
    async getAppliedBillsToVendorCredit(vendorCreditId) {
        return this.getAppliedBillsToVendorCreditService.getAppliedBills(vendorCreditId);
    }
};
exports.VendorCreditApplyBillsApplicationService = VendorCreditApplyBillsApplicationService;
exports.VendorCreditApplyBillsApplicationService = VendorCreditApplyBillsApplicationService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ApplyVendorCreditToBills_service_1.ApplyVendorCreditToBillsService,
        DeleteApplyVendorCreditToBill_service_1.DeleteApplyVendorCreditToBillService,
        GetVendorCreditToApplyBills_service_1.GetVendorCreditToApplyBills,
        GetAppliedBillsToVendorCredit_service_1.GetAppliedBillsToVendorCreditService])
], VendorCreditApplyBillsApplicationService);
//# sourceMappingURL=VendorCreditApplyBillsApplication.service.js.map