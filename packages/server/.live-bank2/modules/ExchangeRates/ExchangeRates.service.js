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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExchangeRatesService = void 0;
const common_1 = require("@nestjs/common");
const ExchangeRate_1 = require("./lib/ExchangeRate");
const types_1 = require("./lib/types");
const TenancyContext_service_1 = require("../Tenancy/TenancyContext.service");
let ExchangeRatesService = class ExchangeRatesService {
    constructor(tenancyContext) {
        this.tenancyContext = tenancyContext;
    }
    async latest(exchangeRateLatestDTO) {
        const tenantMetadata = await this.tenancyContext.getTenantMetadata();
        const baseCurrency = tenantMetadata?.baseCurrency;
        const fromCurrency = exchangeRateLatestDTO.fromCurrency || baseCurrency;
        const toCurrency = exchangeRateLatestDTO.toCurrency || baseCurrency;
        const exchange = new ExchangeRate_1.ExchangeRate(types_1.ExchangeRateServiceType.OpenExchangeRate);
        const exchangeRate = await exchange.latest(fromCurrency, toCurrency);
        return {
            baseCurrency: fromCurrency,
            toCurrency: exchangeRateLatestDTO.toCurrency || toCurrency,
            exchangeRate,
        };
    }
};
exports.ExchangeRatesService = ExchangeRatesService;
exports.ExchangeRatesService = ExchangeRatesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [TenancyContext_service_1.TenancyContext])
], ExchangeRatesService);
//# sourceMappingURL=ExchangeRates.service.js.map