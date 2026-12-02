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
exports.GetCurrenciesService = void 0;
const common_1 = require("@nestjs/common");
const Currency_model_1 = require("../models/Currency.model");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const Currency_transformer_1 = require("../Currency.transformer");
let GetCurrenciesService = class GetCurrenciesService {
    constructor(currencyModel, transformerInjectable) {
        this.currencyModel = currencyModel;
        this.transformerInjectable = transformerInjectable;
    }
    async getCurrencies() {
        const currencies = await this.currencyModel()
            .query()
            .onBuild((query) => {
            query.orderBy('createdAt', 'ASC');
        });
        return this.transformerInjectable.transform(currencies, new Currency_transformer_1.CurrencyTransformer());
    }
};
exports.GetCurrenciesService = GetCurrenciesService;
exports.GetCurrenciesService = GetCurrenciesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Currency_model_1.Currency.name)),
    __metadata("design:paramtypes", [Function, TransformerInjectable_service_1.TransformerInjectable])
], GetCurrenciesService);
//# sourceMappingURL=GetCurrencies.service.js.map