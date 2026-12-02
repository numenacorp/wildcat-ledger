"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ARAgingSummaryModule = void 0;
const common_1 = require("@nestjs/common");
const ARAgingSummaryTableInjectable_1 = require("./ARAgingSummaryTableInjectable");
const ARAgingSummaryExportInjectable_1 = require("./ARAgingSummaryExportInjectable");
const ARAgingSummaryService_1 = require("./ARAgingSummaryService");
const ARAgingSummaryPdfInjectable_1 = require("./ARAgingSummaryPdfInjectable");
const AgingSummary_module_1 = require("../AgingSummary/AgingSummary.module");
const ARAgingSummaryRepository_1 = require("./ARAgingSummaryRepository");
const ARAgingSummaryApplication_1 = require("./ARAgingSummaryApplication");
const ARAgingSummary_controller_1 = require("./ARAgingSummary.controller");
const ARAgingSummaryMeta_1 = require("./ARAgingSummaryMeta");
const FinancialSheetCommon_module_1 = require("../../common/FinancialSheetCommon.module");
const Tenancy_module_1 = require("../../../Tenancy/Tenancy.module");
let ARAgingSummaryModule = class ARAgingSummaryModule {
};
exports.ARAgingSummaryModule = ARAgingSummaryModule;
exports.ARAgingSummaryModule = ARAgingSummaryModule = __decorate([
    (0, common_1.Module)({
        imports: [Tenancy_module_1.TenancyModule, AgingSummary_module_1.AgingSummaryModule, FinancialSheetCommon_module_1.FinancialSheetCommonModule],
        controllers: [ARAgingSummary_controller_1.ARAgingSummaryController],
        providers: [
            ARAgingSummaryTableInjectable_1.ARAgingSummaryTableInjectable,
            ARAgingSummaryExportInjectable_1.ARAgingSummaryExportInjectable,
            ARAgingSummaryService_1.ARAgingSummaryService,
            ARAgingSummaryPdfInjectable_1.ARAgingSummaryPdfInjectable,
            ARAgingSummaryRepository_1.ARAgingSummaryRepository,
            ARAgingSummaryApplication_1.ARAgingSummaryApplication,
            ARAgingSummaryMeta_1.ARAgingSummaryMeta,
        ],
    })
], ARAgingSummaryModule);
//# sourceMappingURL=ARAgingSummary.module.js.map