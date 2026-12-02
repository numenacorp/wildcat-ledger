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
exports.InitialCurrenciesSeedService = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const Currencies = require("js-money/lib/currency");
const Currencies_constants_1 = require("../Currencies.constants");
const Currency_model_1 = require("../models/Currency.model");
let InitialCurrenciesSeedService = class InitialCurrenciesSeedService {
    constructor(currencyModel) {
        this.currencyModel = currencyModel;
    }
    async seedCurrencyByCode(currencyCode) {
        const currencyMeta = Currencies[currencyCode];
        const foundBaseCurrency = await this.currencyModel()
            .query()
            .findOne('currency_code', currencyCode);
        if (!foundBaseCurrency) {
            await this.currencyModel().query().insert({
                currencyCode: currencyMeta.code,
                currencyName: currencyMeta.name,
                currencySign: currencyMeta.symbol,
            });
        }
    }
    async seedInitialCurrencies(baseCurrency) {
        const initialCurrencies = (0, lodash_1.uniq)([...Currencies_constants_1.InitialCurrencies, baseCurrency]);
        const seedCurrencyOpers = initialCurrencies.map((currencyCode) => {
            return this.seedCurrencyByCode(currencyCode);
        });
        await Promise.all(seedCurrencyOpers);
    }
};
exports.InitialCurrenciesSeedService = InitialCurrenciesSeedService;
exports.InitialCurrenciesSeedService = InitialCurrenciesSeedService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Currency_model_1.Currency.name)),
    __metadata("design:paramtypes", [Function])
], InitialCurrenciesSeedService);
//# sourceMappingURL=InitialCurrenciesSeed.service.js.map