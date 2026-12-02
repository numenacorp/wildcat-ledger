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
exports.CommandSaleInvoiceValidators = void 0;
const common_1 = require("@nestjs/common");
const SaleInvoice_1 = require("../models/SaleInvoice");
const ServiceError_1 = require("../../Items/ServiceError");
const constants_1 = require("../constants");
let CommandSaleInvoiceValidators = class CommandSaleInvoiceValidators {
    constructor(saleInvoiceModel) {
        this.saleInvoiceModel = saleInvoiceModel;
    }
    validateInvoiceExistance(invoice) {
        if (!invoice) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.SALE_INVOICE_NOT_FOUND);
        }
    }
    async validateInvoiceNumberUnique(invoiceNumber, notInvoiceId) {
        const saleInvoice = await this.saleInvoiceModel()
            .query()
            .findOne('invoice_no', invoiceNumber)
            .onBuild((builder) => {
            if (notInvoiceId) {
                builder.whereNot('id', notInvoiceId);
            }
        });
        if (saleInvoice) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.INVOICE_NUMBER_NOT_UNIQUE);
        }
    }
    validateInvoiceAmountBiggerPaymentAmount(saleInvoiceAmount, paymentAmount) {
        if (saleInvoiceAmount < paymentAmount) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.INVOICE_AMOUNT_SMALLER_THAN_PAYMENT_AMOUNT);
        }
    }
    validateInvoiceNoRequire(invoiceNo) {
        if (!invoiceNo) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.SALE_INVOICE_NO_IS_REQUIRED);
        }
    }
    async validateCustomerHasNoInvoices(customerId) {
        const invoices = await this.saleInvoiceModel()
            .query()
            .where('customer_id', customerId);
        if (invoices.length > 0) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.CUSTOMER_HAS_SALES_INVOICES);
        }
    }
};
exports.CommandSaleInvoiceValidators = CommandSaleInvoiceValidators;
exports.CommandSaleInvoiceValidators = CommandSaleInvoiceValidators = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(SaleInvoice_1.SaleInvoice.name)),
    __metadata("design:paramtypes", [Function])
], CommandSaleInvoiceValidators);
//# sourceMappingURL=CommandSaleInvoiceValidators.service.js.map