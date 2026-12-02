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
exports.ExchangeRatesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const ExchangeRates_application_1 = require("./ExchangeRates.application");
const ExchangeRateLatestQuery_dto_1 = require("./dtos/ExchangeRateLatestQuery.dto");
const ExchangeRateLatestResponse_dto_1 = require("./dtos/ExchangeRateLatestResponse.dto");
let ExchangeRatesController = class ExchangeRatesController {
    constructor(exchangeRateApp) {
        this.exchangeRateApp = exchangeRateApp;
    }
    async getLatestExchangeRate(query) {
        const exchangeRate = await this.exchangeRateApp.latest({
            fromCurrency: query.from_currency,
            toCurrency: query.to_currency,
        });
        return exchangeRate;
    }
};
exports.ExchangeRatesController = ExchangeRatesController;
__decorate([
    (0, common_1.Get)('/latest'),
    (0, common_1.UsePipes)(new common_1.ValidationPipe({
        transform: true,
        whitelist: true,
        forbidNonWhitelisted: true,
    })),
    (0, swagger_1.ApiOperation)({ summary: 'Get the latest exchange rate' }),
    (0, swagger_1.ApiQuery)({
        name: 'from_currency',
        description: 'Source currency code (ISO 4217)',
        required: false,
        type: String,
        example: 'USD',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'to_currency',
        description: 'Target currency code (ISO 4217)',
        required: false,
        type: String,
        example: 'EUR',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Successfully retrieved exchange rate',
        type: ExchangeRateLatestResponse_dto_1.ExchangeRateLatestResponseDto,
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Invalid currency code or service error',
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ExchangeRateLatestQuery_dto_1.ExchangeRateLatestQueryDto]),
    __metadata("design:returntype", Promise)
], ExchangeRatesController.prototype, "getLatestExchangeRate", null);
exports.ExchangeRatesController = ExchangeRatesController = __decorate([
    (0, common_1.Controller)('exchange-rates'),
    (0, swagger_1.ApiTags)('Exchange Rates'),
    __metadata("design:paramtypes", [ExchangeRates_application_1.ExchangeRateApplication])
], ExchangeRatesController);
//# sourceMappingURL=ExchangeRates.controller.js.map