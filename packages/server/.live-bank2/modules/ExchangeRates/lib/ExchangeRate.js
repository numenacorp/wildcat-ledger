"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExchangeRate = void 0;
const OpenExchangeRate_1 = require("./OpenExchangeRate");
const types_1 = require("./types");
class ExchangeRate {
    constructor(service) {
        this.exchangeRateServiceType = service;
        this.initService();
    }
    initService() {
        if (this.exchangeRateServiceType === types_1.ExchangeRateServiceType.OpenExchangeRate) {
            this.setExchangeRateService(new OpenExchangeRate_1.OpenExchangeRate());
        }
    }
    setExchangeRateService(service) {
        this.exchangeRateService = service;
    }
    latest(baseCurrency, toCurrency) {
        return this.exchangeRateService.latest(baseCurrency, toCurrency);
    }
}
exports.ExchangeRate = ExchangeRate;
//# sourceMappingURL=ExchangeRate.js.map