"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CurrenciesModule = void 0;
const common_1 = require("@nestjs/common");
const Tenancy_module_1 = require("../Tenancy/TenancyModels/Tenancy.module");
const Currency_model_1 = require("./models/Currency.model");
const CreateCurrency_service_1 = require("./commands/CreateCurrency.service");
const EditCurrency_service_1 = require("./commands/EditCurrency.service");
const DeleteCurrency_service_1 = require("./commands/DeleteCurrency.service");
const SeedInitialCurrenciesOnSetup_subscriber_1 = require("./subscribers/SeedInitialCurrenciesOnSetup.subscriber");
const InitialCurrenciesSeed_service_1 = require("./commands/InitialCurrenciesSeed.service");
const CurrenciesApplication_service_1 = require("./CurrenciesApplication.service");
const Currencies_controller_1 = require("./Currencies.controller");
const Tenancy_module_2 = require("../Tenancy/Tenancy.module");
const GetCurrencies_service_1 = require("./queries/GetCurrencies.service");
const GetCurrency_service_1 = require("./queries/GetCurrency.service");
const models = [(0, Tenancy_module_1.RegisterTenancyModel)(Currency_model_1.Currency)];
let CurrenciesModule = class CurrenciesModule {
};
exports.CurrenciesModule = CurrenciesModule;
exports.CurrenciesModule = CurrenciesModule = __decorate([
    (0, common_1.Module)({
        imports: [...models, Tenancy_module_2.TenancyModule],
        exports: [...models],
        providers: [
            CreateCurrency_service_1.CreateCurrencyService,
            EditCurrency_service_1.EditCurrencyService,
            DeleteCurrency_service_1.DeleteCurrencyService,
            GetCurrencies_service_1.GetCurrenciesService,
            GetCurrency_service_1.GetCurrencyService,
            CurrenciesApplication_service_1.CurrenciesApplication,
            InitialCurrenciesSeed_service_1.InitialCurrenciesSeedService,
            SeedInitialCurrenciesOnSetup_subscriber_1.SeedInitialCurrenciesOnSetupSubsriber,
        ],
        controllers: [Currencies_controller_1.CurrenciesController],
    })
], CurrenciesModule);
//# sourceMappingURL=Currencies.module.js.map