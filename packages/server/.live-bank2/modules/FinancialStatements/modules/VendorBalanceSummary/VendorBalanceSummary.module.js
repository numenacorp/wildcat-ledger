"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VendorBalanceSummaryModule = void 0;
const common_1 = require("@nestjs/common");
const VendorBalanceSummary_controller_1 = require("./VendorBalanceSummary.controller");
const VendorBalanceSummaryService_1 = require("./VendorBalanceSummaryService");
const VendorBalanceSummaryTableInjectable_1 = require("./VendorBalanceSummaryTableInjectable");
const VendorBalanceSummaryExportInjectable_1 = require("./VendorBalanceSummaryExportInjectable");
const VendorBalanceSummaryPdf_1 = require("./VendorBalanceSummaryPdf");
const VendorBalanceSummaryApplication_1 = require("./VendorBalanceSummaryApplication");
const VendorBalanceSummaryRepository_1 = require("./VendorBalanceSummaryRepository");
const VendorBalanceSummaryMeta_1 = require("./VendorBalanceSummaryMeta");
const FinancialSheetCommon_module_1 = require("../../common/FinancialSheetCommon.module");
let VendorBalanceSummaryModule = class VendorBalanceSummaryModule {
};
exports.VendorBalanceSummaryModule = VendorBalanceSummaryModule;
exports.VendorBalanceSummaryModule = VendorBalanceSummaryModule = __decorate([
    (0, common_1.Module)({
        imports: [FinancialSheetCommon_module_1.FinancialSheetCommonModule],
        providers: [
            VendorBalanceSummaryTableInjectable_1.VendorBalanceSummaryTableInjectable,
            VendorBalanceSummaryExportInjectable_1.VendorBalanceSummaryExportInjectable,
            VendorBalanceSummaryService_1.VendorBalanceSummaryService,
            VendorBalanceSummaryPdf_1.VendorBalanceSummaryPdf,
            VendorBalanceSummaryApplication_1.VendorBalanceSummaryApplication,
            VendorBalanceSummaryRepository_1.VendorBalanceSummaryRepository,
            VendorBalanceSummaryMeta_1.VendorBalanceSummaryMeta,
        ],
        controllers: [VendorBalanceSummary_controller_1.VendorBalanceSummaryController],
    })
], VendorBalanceSummaryModule);
//# sourceMappingURL=VendorBalanceSummary.module.js.map