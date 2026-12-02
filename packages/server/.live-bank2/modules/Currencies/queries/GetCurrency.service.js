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
exports.GetCurrencyService = void 0;
const Currency_model_1 = require("../models/Currency.model");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const Currency_transformer_1 = require("../Currency.transformer");
const common_1 = require("@nestjs/common");
let GetCurrencyService = class GetCurrencyService {
    constructor(currencyModel, transformInjectable) {
        this.currencyModel = currencyModel;
        this.transformInjectable = transformInjectable;
    }
    getCurrency(currencyCode) {
        const currency = this.currencyModel()
            .query()
            .findOne('currencyCode', currencyCode)
            .throwIfNotFound();
        return this.transformInjectable.transform(currency, new Currency_transformer_1.CurrencyTransformer());
    }
};
exports.GetCurrencyService = GetCurrencyService;
exports.GetCurrencyService = GetCurrencyService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Currency_model_1.Currency.name)),
    __metadata("design:paramtypes", [Function, TransformerInjectable_service_1.TransformerInjectable])
], GetCurrencyService);
//# sourceMappingURL=GetCurrency.service.js.map