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
exports.GetTaxRatesService = void 0;
const common_1 = require("@nestjs/common");
const TaxRate_transformer_1 = require("./TaxRate.transformer");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const TaxRate_model_1 = require("../models/TaxRate.model");
let GetTaxRatesService = class GetTaxRatesService {
    constructor(transformer, taxRateModel) {
        this.transformer = transformer;
        this.taxRateModel = taxRateModel;
    }
    async getTaxRates() {
        const taxRates = await this.taxRateModel().query().orderBy('name', 'ASC');
        return this.transformer.transform(taxRates, new TaxRate_transformer_1.TaxRateTransformer());
    }
};
exports.GetTaxRatesService = GetTaxRatesService;
exports.GetTaxRatesService = GetTaxRatesService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(TaxRate_model_1.TaxRateModel.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable, Function])
], GetTaxRatesService);
//# sourceMappingURL=GetTaxRates.service.js.map