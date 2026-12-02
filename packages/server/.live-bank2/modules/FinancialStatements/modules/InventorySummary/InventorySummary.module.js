"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InventorySummaryModule = void 0;
const common_1 = require("@nestjs/common");
const FinancialSheetCommon_module_1 = require("../../common/FinancialSheetCommon.module");
const InventoryCost_module_1 = require("../../../InventoryCost/InventoryCost.module");
const Tenancy_module_1 = require("../../../Tenancy/Tenancy.module");
const InventorySummaryApplication_1 = require("./InventorySummaryApplication");
const InventorySummary_controller_1 = require("./InventorySummary.controller");
const InventorySummaryExportInjectable_1 = require("./InventorySummaryExportInjectable");
const InventorySummaryMeta_1 = require("./InventorySummaryMeta");
const InventorySummaryRepository_1 = require("./InventorySummaryRepository");
const InventorySummaryService_1 = require("./InventorySummaryService");
const InventorySummaryTableInjectable_1 = require("./InventorySummaryTableInjectable");
const InventorySummaryTablePdf_1 = require("./InventorySummaryTablePdf");
let InventorySummaryModule = class InventorySummaryModule {
};
exports.InventorySummaryModule = InventorySummaryModule;
exports.InventorySummaryModule = InventorySummaryModule = __decorate([
    (0, common_1.Module)({
        imports: [Tenancy_module_1.TenancyModule, FinancialSheetCommon_module_1.FinancialSheetCommonModule, InventoryCost_module_1.InventoryCostModule],
        providers: [
            InventorySummaryApplication_1.InventorySummaryApplication,
            InventorySummaryService_1.InventorySummaryService,
            InventorySummaryRepository_1.InventorySummaryRepository,
            InventorySummaryMeta_1.InventorySummaryMeta,
            InventorySummaryTableInjectable_1.InventorySummaryTableInjectable,
            InventorySummaryExportInjectable_1.InventorySummaryExportInjectable,
            InventorySummaryTablePdf_1.InventorySummaryTablePdf,
        ],
        controllers: [InventorySummary_controller_1.InventorySummaryController],
        exports: [InventorySummaryApplication_1.InventorySummaryApplication],
    })
], InventorySummaryModule);
//# sourceMappingURL=InventorySummary.module.js.map