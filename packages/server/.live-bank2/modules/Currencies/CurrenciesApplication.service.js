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
exports.CurrenciesApplication = void 0;
const common_1 = require("@nestjs/common");
const CreateCurrency_service_1 = require("./commands/CreateCurrency.service");
const EditCurrency_service_1 = require("./commands/EditCurrency.service");
const DeleteCurrency_service_1 = require("./commands/DeleteCurrency.service");
const GetCurrencies_service_1 = require("./queries/GetCurrencies.service");
const GetCurrency_service_1 = require("./queries/GetCurrency.service");
let CurrenciesApplication = class CurrenciesApplication {
    constructor(createCurrencyService, editCurrencyService, deleteCurrencyService, getCurrenciesService, getCurrencyService) {
        this.createCurrencyService = createCurrencyService;
        this.editCurrencyService = editCurrencyService;
        this.deleteCurrencyService = deleteCurrencyService;
        this.getCurrenciesService = getCurrenciesService;
        this.getCurrencyService = getCurrencyService;
    }
    createCurrency(currencyDTO) {
        return this.createCurrencyService.createCurrency(currencyDTO);
    }
    editCurrency(currencyId, currencyDTO) {
        return this.editCurrencyService.editCurrency(currencyId, currencyDTO);
    }
    deleteCurrency(currencyCode) {
        return this.deleteCurrencyService.deleteCurrency(currencyCode);
    }
    getCurrencies() {
        return this.getCurrenciesService.getCurrencies();
    }
    getCurrency(currencyCode) {
        return this.getCurrencyService.getCurrency(currencyCode);
    }
};
exports.CurrenciesApplication = CurrenciesApplication;
exports.CurrenciesApplication = CurrenciesApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreateCurrency_service_1.CreateCurrencyService,
        EditCurrency_service_1.EditCurrencyService,
        DeleteCurrency_service_1.DeleteCurrencyService,
        GetCurrencies_service_1.GetCurrenciesService,
        GetCurrency_service_1.GetCurrencyService])
], CurrenciesApplication);
//# sourceMappingURL=CurrenciesApplication.service.js.map