"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalesByItemsModule = void 0;
const common_1 = require("@nestjs/common");
const SalesByItemsApplication_1 = require("./SalesByItemsApplication");
const SalesByItemsTableInjectable_1 = require("./SalesByItemsTableInjectable");
const SalesByItemsPdfInjectable_1 = require("./SalesByItemsPdfInjectable");
const SalesByItemsService_1 = require("./SalesByItemsService");
const SalesByItemsExport_1 = require("./SalesByItemsExport");
const FinancialSheetCommon_module_1 = require("../../common/FinancialSheetCommon.module");
const SalesByItemsMeta_1 = require("./SalesByItemsMeta");
const Tenancy_module_1 = require("../../../Tenancy/Tenancy.module");
const InventoryCost_module_1 = require("../../../InventoryCost/InventoryCost.module");
const SalesByItems_controller_1 = require("./SalesByItems.controller");
let SalesByItemsModule = class SalesByItemsModule {
};
exports.SalesByItemsModule = SalesByItemsModule;
exports.SalesByItemsModule = SalesByItemsModule = __decorate([
    (0, common_1.Module)({
        providers: [
            SalesByItemsApplication_1.SalesByItemsApplication,
            SalesByItemsTableInjectable_1.SalesByItemsTableInjectable,
            SalesByItemsPdfInjectable_1.SalesByItemsPdfInjectable,
            SalesByItemsService_1.SalesByItemsReportService,
            SalesByItemsExport_1.SalesByItemsExport,
            SalesByItemsMeta_1.SalesByItemsMeta,
        ],
        controllers: [SalesByItems_controller_1.SalesByItemsController],
        imports: [Tenancy_module_1.TenancyModule, FinancialSheetCommon_module_1.FinancialSheetCommonModule, InventoryCost_module_1.InventoryCostModule],
    })
], SalesByItemsModule);
//# sourceMappingURL=SalesByItems.module.js.map