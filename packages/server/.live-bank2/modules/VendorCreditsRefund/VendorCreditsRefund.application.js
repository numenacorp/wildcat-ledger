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
exports.VendorCreditsRefundApplication = void 0;
const common_1 = require("@nestjs/common");
const DeleteRefundVendorCredit_service_1 = require("./commands/DeleteRefundVendorCredit.service");
const CreateRefundVendorCredit_service_1 = require("./commands/CreateRefundVendorCredit.service");
const GetRefundVendorCredit_service_1 = require("./queries/GetRefundVendorCredit.service");
const GetRefundVendorCredits_service_1 = require("./queries/GetRefundVendorCredits.service");
let VendorCreditsRefundApplication = class VendorCreditsRefundApplication {
    constructor(createRefundVendorCreditService, deleteRefundVendorCreditService, getRefundVendorCreditsService, getRefundVendorCreditService) {
        this.createRefundVendorCreditService = createRefundVendorCreditService;
        this.deleteRefundVendorCreditService = deleteRefundVendorCreditService;
        this.getRefundVendorCreditsService = getRefundVendorCreditsService;
        this.getRefundVendorCreditService = getRefundVendorCreditService;
    }
    getVendorCreditRefunds(vendorCreditId) {
        return this.getRefundVendorCreditsService.getVendorCreditRefunds(vendorCreditId);
    }
    async createRefundVendorCredit(vendorCreditId, refundVendorCreditDTO) {
        return this.createRefundVendorCreditService.createRefund(vendorCreditId, refundVendorCreditDTO);
    }
    getRefundVendorCreditTransaction(refundCreditId) {
        return this.getRefundVendorCreditService.getRefundCreditTransaction(refundCreditId);
    }
    async deleteRefundVendorCredit(refundCreditId) {
        return this.deleteRefundVendorCreditService.deleteRefundVendorCreditRefund(refundCreditId);
    }
};
exports.VendorCreditsRefundApplication = VendorCreditsRefundApplication;
exports.VendorCreditsRefundApplication = VendorCreditsRefundApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreateRefundVendorCredit_service_1.CreateRefundVendorCredit,
        DeleteRefundVendorCredit_service_1.DeleteRefundVendorCreditService,
        GetRefundVendorCredits_service_1.GetRefundVendorCreditsService,
        GetRefundVendorCredit_service_1.GetRefundVendorCreditService])
], VendorCreditsRefundApplication);
//# sourceMappingURL=VendorCreditsRefund.application.js.map