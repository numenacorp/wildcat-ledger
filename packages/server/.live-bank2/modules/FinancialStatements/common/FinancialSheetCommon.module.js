"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FinancialSheetCommonModule = void 0;
const common_1 = require("@nestjs/common");
const FinancialSheetMeta_1 = require("./FinancialSheetMeta");
const Tenancy_module_1 = require("../../Tenancy/Tenancy.module");
const TableSheetPdf_1 = require("./TableSheetPdf");
const TemplateInjectable_module_1 = require("../../TemplateInjectable/TemplateInjectable.module");
const ChromiumlyTenancy_module_1 = require("../../ChromiumlyTenancy/ChromiumlyTenancy.module");
const InventoryCost_module_1 = require("../../InventoryCost/InventoryCost.module");
const AccountingBasisService_1 = require("./AccountingBasisService");
let FinancialSheetCommonModule = class FinancialSheetCommonModule {
};
exports.FinancialSheetCommonModule = FinancialSheetCommonModule;
exports.FinancialSheetCommonModule = FinancialSheetCommonModule = __decorate([
    (0, common_1.Module)({
        imports: [
            Tenancy_module_1.TenancyModule,
            TemplateInjectable_module_1.TemplateInjectableModule,
            ChromiumlyTenancy_module_1.ChromiumlyTenancyModule,
            InventoryCost_module_1.InventoryCostModule,
        ],
        providers: [FinancialSheetMeta_1.FinancialSheetMeta, TableSheetPdf_1.TableSheetPdf, AccountingBasisService_1.AccountingBasisService],
        exports: [FinancialSheetMeta_1.FinancialSheetMeta, TableSheetPdf_1.TableSheetPdf, AccountingBasisService_1.AccountingBasisService],
    })
], FinancialSheetCommonModule);
//# sourceMappingURL=FinancialSheetCommon.module.js.map