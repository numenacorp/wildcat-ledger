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
exports.RefundVendorCreditService = void 0;
const common_1 = require("@nestjs/common");
const constants_1 = require("../constants");
const Account_model_1 = require("../../Accounts/models/Account.model");
const RefundVendorCredit_1 = require("../models/RefundVendorCredit");
const VendorCredit_1 = require("../../VendorCredit/models/VendorCredit");
const ServiceError_1 = require("../../Items/ServiceError");
let RefundVendorCreditService = class RefundVendorCreditService {
    constructor(refundVendorCreditModel, accountModel, vendorCreditModel) {
        this.refundVendorCreditModel = refundVendorCreditModel;
        this.accountModel = accountModel;
        this.vendorCreditModel = vendorCreditModel;
        this.getRefundVendorCreditOrThrowError = async (refundVendorCreditId) => {
            const refundCredit = await this.refundVendorCreditModel()
                .query()
                .findById(refundVendorCreditId);
            if (!refundCredit) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.REFUND_VENDOR_CREDIT_NOT_FOUND);
            }
            return refundCredit;
        };
        this.validateRefundDepositAccountType = (account) => {
            const supportedTypes = ['bank', 'cash', 'fixed-asset'];
            if (supportedTypes.indexOf(account.accountType) === -1) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.DEPOSIT_ACCOUNT_INVALID_TYPE);
            }
        };
        this.validateVendorCreditRemainingCredit = (vendorCredit, amount) => {
            if (vendorCredit.creditsRemaining < amount) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.VENDOR_CREDIT_HAS_NO_CREDITS_REMAINING);
            }
        };
    }
};
exports.RefundVendorCreditService = RefundVendorCreditService;
exports.RefundVendorCreditService = RefundVendorCreditService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(RefundVendorCredit_1.RefundVendorCredit.name)),
    __param(1, (0, common_1.Inject)(Account_model_1.Account.name)),
    __param(2, (0, common_1.Inject)(VendorCredit_1.VendorCredit.name)),
    __metadata("design:paramtypes", [Function, Function, Function])
], RefundVendorCreditService);
//# sourceMappingURL=RefundVendorCredit.service.js.map