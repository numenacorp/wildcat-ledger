"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaxRatesModule = void 0;
const common_1 = require("@nestjs/common");
const TaxRate_controller_1 = require("./TaxRate.controller");
const CreateTaxRate_service_1 = require("./commands/CreateTaxRate.service");
const InactivateTaxRate_1 = require("./commands/InactivateTaxRate");
const ActivateTaxRate_service_1 = require("./commands/ActivateTaxRate.service");
const GetTaxRate_service_1 = require("./queries/GetTaxRate.service");
const DeleteTaxRate_service_1 = require("./commands/DeleteTaxRate.service");
const EditTaxRate_service_1 = require("./commands/EditTaxRate.service");
const CommandTaxRatesValidator_service_1 = require("./commands/CommandTaxRatesValidator.service");
const Tenancy_module_1 = require("../Tenancy/Tenancy.module");
const TaxRate_application_1 = require("./TaxRate.application");
const ItemEntriesTaxTransactions_service_1 = require("./ItemEntriesTaxTransactions.service");
const GetTaxRates_service_1 = require("./queries/GetTaxRates.service");
const WriteBillTaxTransactionsSubscriber_1 = require("./subscribers/WriteBillTaxTransactionsSubscriber");
const WriteInvoiceTaxTransactionsSubscriber_1 = require("./subscribers/WriteInvoiceTaxTransactionsSubscriber");
const BillTaxRateValidateSubscriber_1 = require("./subscribers/BillTaxRateValidateSubscriber");
const SaleInvoiceTaxRateValidateSubscriber_1 = require("./subscribers/SaleInvoiceTaxRateValidateSubscriber");
const SyncItemTaxRateOnEditTaxSubscriber_1 = require("./subscribers/SyncItemTaxRateOnEditTaxSubscriber");
const WriteTaxTransactionsItemEntries_1 = require("./WriteTaxTransactionsItemEntries");
const SyncItemTaxRateOnEditTaxRate_1 = require("./SyncItemTaxRateOnEditTaxRate");
const Tenancy_module_2 = require("../Tenancy/TenancyModels/Tenancy.module");
const TaxRateTransaction_model_1 = require("./models/TaxRateTransaction.model");
const TaxRatesExportable_1 = require("./TaxRatesExportable");
const TaxRatesImportable_1 = require("./TaxRatesImportable");
const Features_module_1 = require("../Features/Features.module");
const SalesTaxFeatureGuard_1 = require("./SalesTaxFeatureGuard");
const models = [(0, Tenancy_module_2.RegisterTenancyModel)(TaxRateTransaction_model_1.TaxRateTransaction)];
let TaxRatesModule = class TaxRatesModule {
};
exports.TaxRatesModule = TaxRatesModule;
exports.TaxRatesModule = TaxRatesModule = __decorate([
    (0, common_1.Module)({
        imports: [Tenancy_module_1.TenancyModule, Features_module_1.FeaturesModule, ...models],
        controllers: [TaxRate_controller_1.TaxRatesController],
        providers: [
            CreateTaxRate_service_1.CreateTaxRate,
            EditTaxRate_service_1.EditTaxRateService,
            DeleteTaxRate_service_1.DeleteTaxRateService,
            GetTaxRate_service_1.GetTaxRateService,
            GetTaxRates_service_1.GetTaxRatesService,
            ActivateTaxRate_service_1.ActivateTaxRateService,
            InactivateTaxRate_1.InactivateTaxRateService,
            CommandTaxRatesValidator_service_1.CommandTaxRatesValidators,
            TaxRate_application_1.TaxRatesApplication,
            ItemEntriesTaxTransactions_service_1.ItemEntriesTaxTransactions,
            WriteBillTaxTransactionsSubscriber_1.WriteBillTaxTransactionsSubscriber,
            WriteInvoiceTaxTransactionsSubscriber_1.WriteInvoiceTaxTransactionsSubscriber,
            BillTaxRateValidateSubscriber_1.BillTaxRateValidateSubscriber,
            SaleInvoiceTaxRateValidateSubscriber_1.SaleInvoiceTaxRateValidateSubscriber,
            SyncItemTaxRateOnEditTaxSubscriber_1.SyncItemTaxRateOnEditTaxSubscriber,
            WriteTaxTransactionsItemEntries_1.WriteTaxTransactionsItemEntries,
            SyncItemTaxRateOnEditTaxRate_1.SyncItemTaxRateOnEditTaxRate,
            TaxRatesExportable_1.TaxRatesExportable,
            TaxRatesImportable_1.TaxRatesImportable,
            SalesTaxFeatureGuard_1.SalesTaxFeatureGuard,
        ],
        exports: [ItemEntriesTaxTransactions_service_1.ItemEntriesTaxTransactions, ...models],
    })
], TaxRatesModule);
//# sourceMappingURL=TaxRate.module.js.map