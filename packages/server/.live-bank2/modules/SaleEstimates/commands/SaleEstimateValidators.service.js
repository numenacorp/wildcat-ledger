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
exports.SaleEstimateValidators = void 0;
const common_1 = require("@nestjs/common");
const moment = require("moment");
const constants_1 = require("../constants");
const SaleEstimate_1 = require("../models/SaleEstimate");
const ServiceError_1 = require("../../Items/ServiceError");
let SaleEstimateValidators = class SaleEstimateValidators {
    constructor(saleEstimateModel) {
        this.saleEstimateModel = saleEstimateModel;
    }
    validateEstimateExistance(estimate) {
        if (!estimate) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.SALE_ESTIMATE_NOT_FOUND);
        }
    }
    async validateEstimateNumberExistance(estimateNumber, notEstimateId) {
        const foundSaleEstimate = await this.saleEstimateModel()
            .query()
            .findOne('estimate_number', estimateNumber)
            .onBuild((builder) => {
            if (notEstimateId) {
                builder.whereNot('id', notEstimateId);
            }
        });
        if (foundSaleEstimate) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.SALE_ESTIMATE_NUMBER_EXISTANCE, 'The given sale estimate is not unique.');
        }
    }
    validateEstimateNotConverted(saleEstimate) {
        if (saleEstimate.isConvertedToInvoice) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.SALE_ESTIMATE_CONVERTED_TO_INVOICE);
        }
    }
    validateEstimateNoRequire(estimateNumber) {
        if (!estimateNumber) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.SALE_ESTIMATE_NO_IS_REQUIRED);
        }
    }
    async validateCustomerHasNoEstimates(customerId) {
        const estimates = await this.saleEstimateModel()
            .query()
            .where('customer_id', customerId);
        if (estimates.length > 0) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.CUSTOMER_HAS_SALES_ESTIMATES);
        }
    }
    validateExpirationDate(estimateDate, expirationDate) {
        if (moment(expirationDate).isBefore(estimateDate, 'day')) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.SALE_ESTIMATE_EXPIRATION_DATE_INVALID);
        }
    }
};
exports.SaleEstimateValidators = SaleEstimateValidators;
exports.SaleEstimateValidators = SaleEstimateValidators = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(SaleEstimate_1.SaleEstimate.name)),
    __metadata("design:paramtypes", [Function])
], SaleEstimateValidators);
//# sourceMappingURL=SaleEstimateValidators.service.js.map