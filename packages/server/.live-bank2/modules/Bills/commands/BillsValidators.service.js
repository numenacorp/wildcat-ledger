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
exports.BillsValidators = void 0;
const common_1 = require("@nestjs/common");
const Bills_constants_1 = require("../Bills.constants");
const Bill_1 = require("../models/Bill");
const ServiceError_1 = require("../../Items/ServiceError");
const BillPaymentEntry_1 = require("../../BillPayments/models/BillPaymentEntry");
const VendorCreditAppliedBill_1 = require("../../VendorCreditsApplyBills/models/VendorCreditAppliedBill");
const BillLandedCostsBridge_1 = require("../integrations/BillLandedCostsBridge");
let BillsValidators = class BillsValidators {
    constructor(billModel, billPaymentEntryModel, vendorCreditAppliedBillModel, landedCostsBridge) {
        this.billModel = billModel;
        this.billPaymentEntryModel = billPaymentEntryModel;
        this.vendorCreditAppliedBillModel = vendorCreditAppliedBillModel;
        this.landedCostsBridge = landedCostsBridge;
        this.validateBillHasNoAppliedToCredit = async (billId, trx) => {
            const appliedTransactions = await this.vendorCreditAppliedBillModel()
                .query(trx)
                .where('billId', billId);
            if (appliedTransactions.length > 0) {
                throw new ServiceError_1.ServiceError(Bills_constants_1.ERRORS.BILL_HAS_APPLIED_TO_VENDOR_CREDIT);
            }
        };
    }
    validateBillExistance(bill) {
        if (!bill) {
            throw new ServiceError_1.ServiceError(Bills_constants_1.ERRORS.BILL_NOT_FOUND);
        }
    }
    validateBillAmountBiggerPaidAmount(billAmount, paidAmount) {
        if (billAmount < paidAmount) {
            throw new ServiceError_1.ServiceError(Bills_constants_1.ERRORS.BILL_AMOUNT_SMALLER_THAN_PAID_AMOUNT);
        }
    }
    async validateBillNumberExists(billNumber, notBillId) {
        const foundBills = await this.billModel()
            .query()
            .where('bill_number', billNumber)
            .onBuild((builder) => {
            if (notBillId) {
                builder.whereNot('id', notBillId);
            }
        });
        if (foundBills.length > 0) {
            throw new ServiceError_1.ServiceError(Bills_constants_1.ERRORS.BILL_NUMBER_EXISTS, 'The bill number is not unique.');
        }
    }
    async validateBillHasNoEntries(billId, trx) {
        const entries = await this.billPaymentEntryModel()
            .query(trx)
            .where('bill_id', billId);
        if (entries.length > 0) {
            throw new ServiceError_1.ServiceError(Bills_constants_1.ERRORS.BILL_HAS_ASSOCIATED_PAYMENT_ENTRIES);
        }
        return entries;
    }
    validateBillNoRequire(billNo) {
        if (!billNo) {
            throw new ServiceError_1.ServiceError(Bills_constants_1.ERRORS.BILL_NO_IS_REQUIRED);
        }
    }
    async validateBillHasNoLandedCost(billId, trx) {
        await this.landedCostsBridge.validateBillHasNoLandedCosts(billId, trx);
    }
    async validateCostEntriesShouldBeInventoryItems(newEntriesDTO) {
        await this.landedCostsBridge.validateBillEntries(newEntriesDTO);
    }
    async validateVendorHasNoBills(vendorId) {
        const bills = await this.billModel().query().where('vendor_id', vendorId);
        if (bills.length > 0) {
            throw new ServiceError_1.ServiceError(Bills_constants_1.ERRORS.VENDOR_HAS_BILLS);
        }
    }
};
exports.BillsValidators = BillsValidators;
exports.BillsValidators = BillsValidators = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Bill_1.Bill.name)),
    __param(1, (0, common_1.Inject)(BillPaymentEntry_1.BillPaymentEntry.name)),
    __param(2, (0, common_1.Inject)(VendorCreditAppliedBill_1.VendorCreditAppliedBill.name)),
    __metadata("design:paramtypes", [Function, Function, Function, BillLandedCostsBridge_1.BillLandedCostsBridge])
], BillsValidators);
//# sourceMappingURL=BillsValidators.service.js.map