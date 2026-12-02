"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.APAgingSummaryModule = void 0;
const common_1 = require("@nestjs/common");
const APAgingSummaryService_1 = require("./APAgingSummaryService");
const AgingSummary_module_1 = require("../AgingSummary/AgingSummary.module");
const APAgingSummaryTableInjectable_1 = require("./APAgingSummaryTableInjectable");
const APAgingSummaryExportInjectable_1 = require("./APAgingSummaryExportInjectable");
const APAgingSummaryPdfInjectable_1 = require("./APAgingSummaryPdfInjectable");
const APAgingSummaryRepository_1 = require("./APAgingSummaryRepository");
const APAgingSummaryApplication_1 = require("./APAgingSummaryApplication");
const APAgingSummary_controller_1 = require("./APAgingSummary.controller");
const APAgingSummaryMeta_1 = require("./APAgingSummaryMeta");
const FinancialSheetCommon_module_1 = require("../../common/FinancialSheetCommon.module");
const Tenancy_module_1 = require("../../../Tenancy/Tenancy.module");
let APAgingSummaryModule = class APAgingSummaryModule {
};
exports.APAgingSummaryModule = APAgingSummaryModule;
exports.APAgingSummaryModule = APAgingSummaryModule = __decorate([
    (0, common_1.Module)({
        imports: [Tenancy_module_1.TenancyModule, AgingSummary_module_1.AgingSummaryModule, FinancialSheetCommon_module_1.FinancialSheetCommonModule],
        providers: [
            APAgingSummaryService_1.APAgingSummaryService,
            APAgingSummaryMeta_1.APAgingSummaryMeta,
            APAgingSummaryTableInjectable_1.APAgingSummaryTableInjectable,
            APAgingSummaryExportInjectable_1.APAgingSummaryExportInjectable,
            APAgingSummaryPdfInjectable_1.APAgingSummaryPdfInjectable,
            APAgingSummaryRepository_1.APAgingSummaryRepository,
            APAgingSummaryApplication_1.APAgingSummaryApplication,
        ],
        controllers: [APAgingSummary_controller_1.APAgingSummaryController],
    })
], APAgingSummaryModule);
//# sourceMappingURL=APAgingSummary.module.js.map