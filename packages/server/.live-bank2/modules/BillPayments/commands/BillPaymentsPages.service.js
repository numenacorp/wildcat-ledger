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
exports.BillPaymentsPages = void 0;
const lodash_1 = require("lodash");
const constants_1 = require("../constants");
const common_1 = require("@nestjs/common");
const Bill_1 = require("../../Bills/models/Bill");
const BillPayment_1 = require("../models/BillPayment");
const ServiceError_1 = require("../../Items/ServiceError");
let BillPaymentsPages = class BillPaymentsPages {
    constructor(billModel, billPaymentModel) {
        this.billModel = billModel;
        this.billPaymentModel = billPaymentModel;
    }
    async getBillPaymentEditPage(billPaymentId) {
        const billPayment = await this.billPaymentModel()
            .query()
            .findById(billPaymentId)
            .withGraphFetched('entries.bill')
            .withGraphFetched('attachments');
        if (!billPayment) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.PAYMENT_MADE_NOT_FOUND);
        }
        const paymentEntries = billPayment.entries.map((entry) => ({
            ...this.mapBillToPageEntry(entry.bill),
            dueAmount: entry.bill.dueAmount + entry.paymentAmount,
            paymentAmount: entry.paymentAmount,
        }));
        const resPayableBills = await this.billModel()
            .query()
            .modify('opened')
            .modify('dueBills')
            .where('vendor_id', billPayment.vendorId)
            .whereNotIn('id', billPayment.entries.map((e) => e.billId))
            .orderBy('bill_date', 'ASC');
        const restPayableEntries = resPayableBills.map(this.mapBillToPageEntry);
        const entries = [...paymentEntries, ...restPayableEntries];
        return {
            billPayment: (0, lodash_1.omit)(billPayment, ['entries']),
            entries,
        };
    }
    async getNewPageEntries(vendorId) {
        const payableBills = await this.billModel()
            .query()
            .modify('opened')
            .modify('dueBills')
            .where('vendor_id', vendorId)
            .orderBy('bill_date', 'ASC');
        return payableBills.map(this.mapBillToPageEntry);
    }
    mapBillToPageEntry(bill) {
        return {
            entryType: 'invoice',
            billId: bill.id,
            billNo: bill.billNumber,
            amount: bill.amount,
            dueAmount: bill.dueAmount,
            totalPaymentAmount: bill.paymentAmount,
            paymentAmount: bill.paymentAmount,
            currencyCode: bill.currencyCode,
            date: bill.billDate,
        };
    }
};
exports.BillPaymentsPages = BillPaymentsPages;
exports.BillPaymentsPages = BillPaymentsPages = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Bill_1.Bill.name)),
    __param(1, (0, common_1.Inject)(BillPayment_1.BillPayment.name)),
    __metadata("design:paramtypes", [Function, Function])
], BillPaymentsPages);
//# sourceMappingURL=BillPaymentsPages.service.js.map