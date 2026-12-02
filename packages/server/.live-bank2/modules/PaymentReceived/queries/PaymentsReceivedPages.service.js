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
exports.PaymentsReceivedPagesService = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const constants_1 = require("../constants");
const SaleInvoice_1 = require("../../SaleInvoices/models/SaleInvoice");
const PaymentReceived_1 = require("../models/PaymentReceived");
const ServiceError_1 = require("../../Items/ServiceError");
let PaymentsReceivedPagesService = class PaymentsReceivedPagesService {
    constructor(saleInvoice, paymentReceived) {
        this.saleInvoice = saleInvoice;
        this.paymentReceived = paymentReceived;
    }
    invoiceToPageEntry(invoice) {
        return {
            entryType: 'invoice',
            invoiceId: invoice.id,
            invoiceNo: invoice.invoiceNo,
            amount: invoice.balance,
            dueAmount: invoice.dueAmount,
            paymentAmount: invoice.paymentAmount,
            totalPaymentAmount: invoice.paymentAmount,
            currencyCode: invoice.currencyCode,
            date: invoice.invoiceDate,
        };
    }
    async getNewPageEntries(customerId) {
        const entries = await this.saleInvoice()
            .query()
            .modify('delivered')
            .modify('dueInvoices')
            .where('customer_id', customerId)
            .orderBy('invoice_date', 'ASC');
        return entries.map(this.invoiceToPageEntry);
    }
    async getPaymentReceiveEditPage(paymentReceiveId) {
        const paymentReceive = await this.paymentReceived()
            .query()
            .findById(paymentReceiveId)
            .withGraphFetched('entries.invoice')
            .withGraphFetched('attachments');
        if (!paymentReceive) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.PAYMENT_RECEIVE_NOT_EXISTS);
        }
        const paymentEntries = paymentReceive.entries.map((entry) => ({
            ...this.invoiceToPageEntry(entry.invoice),
            dueAmount: entry.invoice.dueAmount + entry.paymentAmount,
            paymentAmount: entry.paymentAmount,
            index: entry.index,
        }));
        const restReceivableInvoices = await this.saleInvoice()
            .query()
            .modify('delivered')
            .modify('dueInvoices')
            .where('customer_id', paymentReceive.customerId)
            .whereNotIn('id', paymentReceive.entries.map((entry) => entry.invoiceId))
            .orderBy('invoice_date', 'ASC');
        const restReceivableEntries = restReceivableInvoices.map(this.invoiceToPageEntry);
        const entries = [...paymentEntries, ...restReceivableEntries];
        return {
            data: (0, lodash_1.omit)(paymentReceive, ['entries']),
            entries,
        };
    }
};
exports.PaymentsReceivedPagesService = PaymentsReceivedPagesService;
exports.PaymentsReceivedPagesService = PaymentsReceivedPagesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(SaleInvoice_1.SaleInvoice.name)),
    __param(1, (0, common_1.Inject)(PaymentReceived_1.PaymentReceived.name)),
    __metadata("design:paramtypes", [Function, Function])
], PaymentsReceivedPagesService);
//# sourceMappingURL=PaymentsReceivedPages.service.js.map