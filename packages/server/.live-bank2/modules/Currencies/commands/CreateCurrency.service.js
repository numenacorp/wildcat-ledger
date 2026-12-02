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
exports.CreateCurrencyService = void 0;
const common_1 = require("@nestjs/common");
const Currency_model_1 = require("../models/Currency.model");
const ServiceError_1 = require("../../Items/ServiceError");
const Currencies_constants_1 = require("../Currencies.constants");
let CreateCurrencyService = class CreateCurrencyService {
    constructor(currencyModel) {
        this.currencyModel = currencyModel;
    }
    async createCurrency(currencyDTO) {
        await this.validateCurrencyCodeUniquiness(currencyDTO.currencyCode);
        return this.currencyModel()
            .query()
            .insertAndFetch({ ...currencyDTO });
    }
    async validateCurrencyCodeUniquiness(currencyCode, currencyId) {
        const foundCurrency = await this.currencyModel()
            .query()
            .onBuild((query) => {
            query.findOne('currency_code', currencyCode);
            if (currencyId) {
                query.whereNot('id', currencyId);
            }
        });
        if (foundCurrency) {
            throw new ServiceError_1.ServiceError(Currencies_constants_1.ERRORS.CURRENCY_CODE_EXISTS);
        }
    }
};
exports.CreateCurrencyService = CreateCurrencyService;
exports.CreateCurrencyService = CreateCurrencyService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Currency_model_1.Currency.name)),
    __metadata("design:paramtypes", [Function])
], CreateCurrencyService);
//# sourceMappingURL=CreateCurrency.service.js.map