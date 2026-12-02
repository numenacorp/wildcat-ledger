"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InventoryItemDetailsModule = void 0;
const common_1 = require("@nestjs/common");
const InventoryItemDetails_controller_1 = require("./InventoryItemDetails.controller");
const InventoryItemDetailsTablePdf_1 = require("./InventoryItemDetailsTablePdf");
const InventoryItemDetails_service_1 = require("./InventoryItemDetails.service");
const InventoryItemDetailsTableInjectable_1 = require("./InventoryItemDetailsTableInjectable");
const InventoryItemDetailsExportInjectable_1 = require("./InventoryItemDetailsExportInjectable");
const InventoryItemDetailsApplication_1 = require("./InventoryItemDetailsApplication");
const InventoryItemDetailsRepository_1 = require("./InventoryItemDetailsRepository");
const InventoryItemDetailsMeta_1 = require("./InventoryItemDetailsMeta");
const FinancialSheetCommon_module_1 = require("../../common/FinancialSheetCommon.module");
const InventoryCost_module_1 = require("../../../InventoryCost/InventoryCost.module");
const Tenancy_module_1 = require("../../../Tenancy/Tenancy.module");
let InventoryItemDetailsModule = class InventoryItemDetailsModule {
};
exports.InventoryItemDetailsModule = InventoryItemDetailsModule;
exports.InventoryItemDetailsModule = InventoryItemDetailsModule = __decorate([
    (0, common_1.Module)({
        imports: [Tenancy_module_1.TenancyModule, FinancialSheetCommon_module_1.FinancialSheetCommonModule, InventoryCost_module_1.InventoryCostModule],
        providers: [
            InventoryItemDetailsApplication_1.InventoryItemDetailsApplication,
            InventoryItemDetailsExportInjectable_1.InventoryItemDetailsExportInjectable,
            InventoryItemDetailsTableInjectable_1.InventoryDetailsTableInjectable,
            InventoryItemDetails_service_1.InventoryDetailsService,
            InventoryItemDetailsTablePdf_1.InventoryDetailsTablePdf,
            InventoryItemDetailsRepository_1.InventoryItemDetailsRepository,
            InventoryItemDetailsMeta_1.InventoryDetailsMetaInjectable,
        ],
        controllers: [InventoryItemDetails_controller_1.InventoryItemDetailsController],
    })
], InventoryItemDetailsModule);
//# sourceMappingURL=InventoryItemDetails.module.js.map