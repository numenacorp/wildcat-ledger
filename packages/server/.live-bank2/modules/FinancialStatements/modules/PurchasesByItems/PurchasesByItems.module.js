"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PurchasesByItemsModule = void 0;
const common_1 = require("@nestjs/common");
const PurchasesByItemsTableInjectable_1 = require("./PurchasesByItemsTableInjectable");
const PurchasesByItems_service_1 = require("./PurchasesByItems.service");
const PurchasesByItemsPdf_1 = require("./PurchasesByItemsPdf");
const PurchasesByItemsExport_1 = require("./PurchasesByItemsExport");
const PurchasesByItemsApplication_1 = require("./PurchasesByItemsApplication");
const PurchasesByItems_controller_1 = require("./PurchasesByItems.controller");
const PurchasesByItemsMeta_1 = require("./PurchasesByItemsMeta");
const Tenancy_module_1 = require("../../../Tenancy/Tenancy.module");
const InventoryCost_module_1 = require("../../../InventoryCost/InventoryCost.module");
const FinancialSheetCommon_module_1 = require("../../common/FinancialSheetCommon.module");
let PurchasesByItemsModule = class PurchasesByItemsModule {
};
exports.PurchasesByItemsModule = PurchasesByItemsModule;
exports.PurchasesByItemsModule = PurchasesByItemsModule = __decorate([
    (0, common_1.Module)({
        imports: [Tenancy_module_1.TenancyModule, InventoryCost_module_1.InventoryCostModule, FinancialSheetCommon_module_1.FinancialSheetCommonModule],
        providers: [
            PurchasesByItemsTableInjectable_1.PurchasesByItemsTableInjectable,
            PurchasesByItems_service_1.PurchasesByItemsService,
            PurchasesByItemsExport_1.PurchasesByItemsExport,
            PurchasesByItemsPdf_1.PurchasesByItemsPdf,
            PurchasesByItemsMeta_1.PurchasesByItemsMeta,
            PurchasesByItemsApplication_1.PurchasesByItemsApplication,
        ],
        exports: [PurchasesByItemsApplication_1.PurchasesByItemsApplication],
        controllers: [PurchasesByItems_controller_1.PurchasesByItemReportController],
    })
], PurchasesByItemsModule);
//# sourceMappingURL=PurchasesByItems.module.js.map