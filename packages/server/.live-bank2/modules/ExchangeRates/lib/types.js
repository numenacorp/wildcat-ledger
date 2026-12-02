"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OPEN_EXCHANGE_RATE_LATEST_URL = exports.EchangeRateErrors = exports.ExchangeRateServiceType = void 0;
var ExchangeRateServiceType;
(function (ExchangeRateServiceType) {
    ExchangeRateServiceType["OpenExchangeRate"] = "OpenExchangeRate";
})(ExchangeRateServiceType || (exports.ExchangeRateServiceType = ExchangeRateServiceType = {}));
var EchangeRateErrors;
(function (EchangeRateErrors) {
    EchangeRateErrors["EX_RATE_SERVICE_NOT_ALLOWED"] = "EX_RATE_SERVICE_NOT_ALLOWED";
    EchangeRateErrors["EX_RATE_LIMIT_EXCEEDED"] = "EX_RATE_LIMIT_EXCEEDED";
    EchangeRateErrors["EX_RATE_SERVICE_API_KEY_REQUIRED"] = "EX_RATE_SERVICE_API_KEY_REQUIRED";
    EchangeRateErrors["EX_RATE_INVALID_BASE_CURRENCY"] = "EX_RATE_INVALID_BASE_CURRENCY";
})(EchangeRateErrors || (exports.EchangeRateErrors = EchangeRateErrors = {}));
exports.OPEN_EXCHANGE_RATE_LATEST_URL = 'https://openexchangerates.org/api/latest.json';
//# sourceMappingURL=types.js.map