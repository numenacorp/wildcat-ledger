"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalesTaxLiabilityModule = void 0;
const common_1 = require("@nestjs/common");
const SalesTaxLiabiltiySummaryPdf_1 = require("./SalesTaxLiabiltiySummaryPdf");
const SalesTaxLiabilitySummaryTableInjectable_1 = require("./SalesTaxLiabilitySummaryTableInjectable");
const SalesTaxLiabilitySummaryExportInjectable_1 = require("./SalesTaxLiabilitySummaryExportInjectable");
const SalesTaxLiabilitySummaryService_1 = require("./SalesTaxLiabilitySummaryService");
const SalesTaxLiabilitySummaryApplication_1 = require("./SalesTaxLiabilitySummaryApplication");
const SalesTaxLiabilitySummary_controller_1 = require("./SalesTaxLiabilitySummary.controller");
const FinancialSheetCommon_module_1 = require("../../common/FinancialSheetCommon.module");
const SalesTaxLiabilitySummaryRepository_1 = require("./SalesTaxLiabilitySummaryRepository");
const SalesTaxLiabilitySummaryMeta_1 = require("./SalesTaxLiabilitySummaryMeta");
const Tenancy_module_1 = require("../../../Tenancy/Tenancy.module");
const Features_module_1 = require("../../../Features/Features.module");
const SalesTaxFeatureGuard_1 = require("../../../TaxRates/SalesTaxFeatureGuard");
let SalesTaxLiabilityModule = class SalesTaxLiabilityModule {
};
exports.SalesTaxLiabilityModule = SalesTaxLiabilityModule;
exports.SalesTaxLiabilityModule = SalesTaxLiabilityModule = __decorate([
    (0, common_1.Module)({
        imports: [FinancialSheetCommon_module_1.FinancialSheetCommonModule, Tenancy_module_1.TenancyModule, Features_module_1.FeaturesModule],
        providers: [
            SalesTaxLiabiltiySummaryPdf_1.SalesTaxLiabiltiySummaryPdf,
            SalesTaxLiabilitySummaryTableInjectable_1.SalesTaxLiabilitySummaryTableInjectable,
            SalesTaxLiabilitySummaryExportInjectable_1.SalesTaxLiabilitySummaryExportInjectable,
            SalesTaxLiabilitySummaryService_1.SalesTaxLiabilitySummaryService,
            SalesTaxLiabilitySummaryRepository_1.SalesTaxLiabilitySummaryRepository,
            SalesTaxLiabilitySummaryMeta_1.SalesTaxLiabilitySummaryMeta,
            SalesTaxLiabilitySummaryApplication_1.SalesTaxLiabilitySummaryApplication,
            SalesTaxFeatureGuard_1.SalesTaxFeatureGuard,
        ],
        controllers: [SalesTaxLiabilitySummary_controller_1.SalesTaxLiabilitySummaryController],
    })
], SalesTaxLiabilityModule);
//# sourceMappingURL=SalesTaxLiability.module.js.map