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
exports.DeleteCurrencyService = void 0;
const common_1 = require("@nestjs/common");
const Currency_model_1 = require("../models/Currency.model");
const ServiceError_1 = require("../../Items/ServiceError");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
const Currencies_constants_1 = require("../Currencies.constants");
let DeleteCurrencyService = class DeleteCurrencyService {
    constructor(currencyModel, tenancyContext) {
        this.currencyModel = currencyModel;
        this.tenancyContext = tenancyContext;
    }
    async deleteCurrency(currencyCode) {
        await this.currencyModel()
            .query()
            .findOne('currency_code', currencyCode)
            .throwIfNotFound();
        await this.validateCannotDeleteBaseCurrency(currencyCode);
        await this.currencyModel()
            .query()
            .where('currency_code', currencyCode)
            .delete();
    }
    async validateCannotDeleteBaseCurrency(currencyCode) {
        const tenant = await this.tenancyContext.getTenant(true);
        if (tenant.metadata.baseCurrency === currencyCode) {
            throw new ServiceError_1.ServiceError(Currencies_constants_1.ERRORS.CANNOT_DELETE_BASE_CURRENCY);
        }
    }
};
exports.DeleteCurrencyService = DeleteCurrencyService;
exports.DeleteCurrencyService = DeleteCurrencyService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Currency_model_1.Currency.name)),
    __metadata("design:paramtypes", [Function, TenancyContext_service_1.TenancyContext])
], DeleteCurrencyService);
//# sourceMappingURL=DeleteCurrency.service.js.map