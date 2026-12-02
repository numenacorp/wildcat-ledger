"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InventoryValuationSheetModule = void 0;
const common_1 = require("@nestjs/common");
const InventoryValuationSheetPdf_1 = require("./InventoryValuationSheetPdf");
const InventoryValuationSheetTableInjectable_1 = require("./InventoryValuationSheetTableInjectable");
const InventoryValuationSheetMeta_1 = require("./InventoryValuationSheetMeta");
const InventoryValuation_controller_1 = require("./InventoryValuation.controller");
const InventoryValuationSheetService_1 = require("./InventoryValuationSheetService");
const InventoryValuationSheetApplication_1 = require("./InventoryValuationSheetApplication");
const FinancialSheetCommon_module_1 = require("../../common/FinancialSheetCommon.module");
const InventoryValuationSheetRepository_1 = require("./InventoryValuationSheetRepository");
const InventoryValuationSheetExportable_1 = require("./InventoryValuationSheetExportable");
const InventoryCost_module_1 = require("../../../InventoryCost/InventoryCost.module");
const Tenancy_module_1 = require("../../../Tenancy/Tenancy.module");
let InventoryValuationSheetModule = class InventoryValuationSheetModule {
};
exports.InventoryValuationSheetModule = InventoryValuationSheetModule;
exports.InventoryValuationSheetModule = InventoryValuationSheetModule = __decorate([
    (0, common_1.Module)({
        imports: [Tenancy_module_1.TenancyModule, FinancialSheetCommon_module_1.FinancialSheetCommonModule, InventoryCost_module_1.InventoryCostModule],
        providers: [
            InventoryValuationSheetPdf_1.InventoryValuationSheetPdf,
            InventoryValuationSheetTableInjectable_1.InventoryValuationSheetTableInjectable,
            InventoryValuationSheetMeta_1.InventoryValuationMetaInjectable,
            InventoryValuationSheetService_1.InventoryValuationSheetService,
            InventoryValuationSheetApplication_1.InventoryValuationSheetApplication,
            InventoryValuationSheetRepository_1.InventoryValuationSheetRepository,
            InventoryValuationSheetExportable_1.InventoryValuationSheetExportable,
        ],
        controllers: [InventoryValuation_controller_1.InventoryValuationController],
        exports: [InventoryValuationSheetApplication_1.InventoryValuationSheetApplication],
    })
], InventoryValuationSheetModule);
//# sourceMappingURL=InventoryValuationSheet.module.js.map