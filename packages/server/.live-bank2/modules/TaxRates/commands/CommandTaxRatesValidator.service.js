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
exports.CommandTaxRatesValidators = void 0;
const lodash_1 = require("lodash");
const constants_1 = require("../constants");
const TaxRate_model_1 = require("../models/TaxRate.model");
const common_1 = require("@nestjs/common");
const common_2 = require("@nestjs/common");
const ServiceError_1 = require("../../Items/ServiceError");
const FeaturesManager_1 = require("../../Features/FeaturesManager");
const Features_1 = require("../../../common/types/Features");
let CommandTaxRatesValidators = class CommandTaxRatesValidators {
    constructor(taxRateModel, featuresManager) {
        this.taxRateModel = taxRateModel;
        this.featuresManager = featuresManager;
    }
    validateTaxRateExistance(taxRate) {
        if (!taxRate) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.TAX_RATE_NOT_FOUND);
        }
    }
    validateTaxRateNotActive(taxRate) {
        if (taxRate.active) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.TAX_RATE_ALREADY_ACTIVE);
        }
    }
    validateTaxRateNotInactive(taxRate) {
        if (!taxRate.active) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.TAX_RATE_ALREADY_INACTIVE);
        }
    }
    async validateTaxCodeUnique(taxCode, trx) {
        const foundTaxCode = await this.taxRateModel()
            .query(trx)
            .findOne({ code: taxCode });
        if (foundTaxCode) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.TAX_CODE_NOT_UNIQUE);
        }
    }
    async validateItemEntriesTaxCode(itemEntriesDTO) {
        const isSalesTaxEnabled = await this.featuresManager.accessible(Features_1.Features.SALES_TAX);
        if (!isSalesTaxEnabled)
            return;
        const filteredTaxEntries = itemEntriesDTO.filter((e) => e.taxCode);
        const taxCodes = filteredTaxEntries.map((e) => e.taxCode);
        if (taxCodes.length === 0)
            return;
        const foundTaxCodes = await this.taxRateModel()
            .query()
            .whereIn('code', taxCodes);
        const foundCodes = foundTaxCodes.map((tax) => tax.code);
        const notFoundTaxCodes = (0, lodash_1.difference)(taxCodes, foundCodes);
        if (notFoundTaxCodes.length > 0) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.ITEM_ENTRY_TAX_RATE_CODE_NOT_FOUND);
        }
    }
    async validateItemEntriesTaxCodeId(itemEntriesDTO) {
        const isSalesTaxEnabled = await this.featuresManager.accessible(Features_1.Features.SALES_TAX);
        if (!isSalesTaxEnabled)
            return;
        const filteredTaxEntries = itemEntriesDTO.filter((e) => e.taxRateId);
        const taxRatesIds = filteredTaxEntries.map((e) => e.taxRateId);
        if (taxRatesIds.length === 0)
            return;
        const foundTaxCodes = await this.taxRateModel()
            .query()
            .whereIn('id', taxRatesIds);
        const foundTaxRatesIds = foundTaxCodes.map((tax) => tax.id);
        const notFoundTaxCodes = (0, lodash_1.difference)(taxRatesIds, foundTaxRatesIds);
        if (notFoundTaxCodes.length > 0) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.ITEM_ENTRY_TAX_RATE_ID_NOT_FOUND);
        }
    }
};
exports.CommandTaxRatesValidators = CommandTaxRatesValidators;
exports.CommandTaxRatesValidators = CommandTaxRatesValidators = __decorate([
    (0, common_2.Injectable)(),
    __param(0, (0, common_1.Inject)(TaxRate_model_1.TaxRateModel.name)),
    __metadata("design:paramtypes", [Function, FeaturesManager_1.FeaturesManager])
], CommandTaxRatesValidators);
//# sourceMappingURL=CommandTaxRatesValidator.service.js.map