"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExchangeRatesModule = void 0;
const common_1 = require("@nestjs/common");
const ExchangeRates_controller_1 = require("./ExchangeRates.controller");
const ExchangeRates_service_1 = require("./ExchangeRates.service");
const ExchangeRates_application_1 = require("./ExchangeRates.application");
const Tenancy_module_1 = require("../Tenancy/Tenancy.module");
let ExchangeRatesModule = class ExchangeRatesModule {
};
exports.ExchangeRatesModule = ExchangeRatesModule;
exports.ExchangeRatesModule = ExchangeRatesModule = __decorate([
    (0, common_1.Module)({
        imports: [Tenancy_module_1.TenancyModule],
        providers: [ExchangeRates_service_1.ExchangeRatesService, ExchangeRates_application_1.ExchangeRateApplication],
        controllers: [ExchangeRates_controller_1.ExchangeRatesController],
        exports: [ExchangeRates_service_1.ExchangeRatesService, ExchangeRates_application_1.ExchangeRateApplication],
    })
], ExchangeRatesModule);
//# sourceMappingURL=ExchangeRates.module.js.map