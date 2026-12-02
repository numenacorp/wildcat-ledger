"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OpenExchangeRate = void 0;
const axios_1 = require("axios");
const types_1 = require("./types");
const ServiceError_1 = require("../../Items/ServiceError");
class OpenExchangeRate {
    constructor(appId) {
        this.appId = appId || process.env.OPEN_EXCHANGE_RATE_APP_ID || '';
    }
    async latest(baseCurrency, toCurrency) {
        this.validateApiIdExistance();
        try {
            const result = await axios_1.default.get(types_1.OPEN_EXCHANGE_RATE_LATEST_URL, {
                params: {
                    app_id: this.appId,
                    base: baseCurrency,
                    symbols: toCurrency,
                },
            });
            return result.data.rates[toCurrency] || 1;
        }
        catch (error) {
            this.handleLatestErrors(error);
        }
    }
    validateApiIdExistance() {
        if (!this.appId) {
            throw new ServiceError_1.ServiceError(types_1.EchangeRateErrors.EX_RATE_SERVICE_API_KEY_REQUIRED, 'Invalid App ID provided. Please sign up at https://openexchangerates.org/signup, or contact support@openexchangerates.org.');
        }
    }
    handleLatestErrors(error) {
        if (error.response?.data?.message === 'missing_app_id') {
            throw new ServiceError_1.ServiceError(types_1.EchangeRateErrors.EX_RATE_SERVICE_API_KEY_REQUIRED, 'Invalid App ID provided. Please sign up at https://openexchangerates.org/signup, or contact support@openexchangerates.org.');
        }
        else if (error.response?.data?.message === 'invalid_app_id') {
            throw new ServiceError_1.ServiceError(types_1.EchangeRateErrors.EX_RATE_SERVICE_API_KEY_REQUIRED, 'Invalid App ID provided. Please sign up at https://openexchangerates.org/signup, or contact support@openexchangerates.org.');
        }
        else if (error.response?.data?.message === 'not_allowed') {
            throw new ServiceError_1.ServiceError(types_1.EchangeRateErrors.EX_RATE_SERVICE_NOT_ALLOWED, 'Getting the exchange rate from the given base currency to the given currency is not allowed.');
        }
        else if (error.response?.data?.message === 'invalid_base') {
            throw new ServiceError_1.ServiceError(types_1.EchangeRateErrors.EX_RATE_INVALID_BASE_CURRENCY, 'The given base currency is invalid.');
        }
        throw error;
    }
}
exports.OpenExchangeRate = OpenExchangeRate;
//# sourceMappingURL=OpenExchangeRate.js.map