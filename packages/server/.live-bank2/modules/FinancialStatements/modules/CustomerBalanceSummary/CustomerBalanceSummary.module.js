"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomerBalanceSummaryModule = void 0;
const common_1 = require("@nestjs/common");
const CustomerBalanceSummaryApplication_1 = require("./CustomerBalanceSummaryApplication");
const CustomerBalanceSummaryExportInjectable_1 = require("./CustomerBalanceSummaryExportInjectable");
const CustomerBalanceSummaryMeta_1 = require("./CustomerBalanceSummaryMeta");
const CustomerBalanceSummaryPdf_1 = require("./CustomerBalanceSummaryPdf");
const CustomerBalanceSummaryService_1 = require("./CustomerBalanceSummaryService");
const CustomerBalanceSummaryTableInjectable_1 = require("./CustomerBalanceSummaryTableInjectable");
const CustomerBalanceSummary_controller_1 = require("./CustomerBalanceSummary.controller");
const FinancialSheetCommon_module_1 = require("../../common/FinancialSheetCommon.module");
const CustomerBalanceSummaryRepository_1 = require("./CustomerBalanceSummaryRepository");
const Tenancy_module_1 = require("../../../Tenancy/Tenancy.module");
let CustomerBalanceSummaryModule = class CustomerBalanceSummaryModule {
};
exports.CustomerBalanceSummaryModule = CustomerBalanceSummaryModule;
exports.CustomerBalanceSummaryModule = CustomerBalanceSummaryModule = __decorate([
    (0, common_1.Module)({
        imports: [Tenancy_module_1.TenancyModule, FinancialSheetCommon_module_1.FinancialSheetCommonModule],
        controllers: [CustomerBalanceSummary_controller_1.CustomerBalanceSummaryController],
        providers: [
            CustomerBalanceSummaryApplication_1.CustomerBalanceSummaryApplication,
            CustomerBalanceSummaryExportInjectable_1.CustomerBalanceSummaryExportInjectable,
            CustomerBalanceSummaryMeta_1.CustomerBalanceSummaryMeta,
            CustomerBalanceSummaryPdf_1.CustomerBalanceSummaryPdf,
            CustomerBalanceSummaryService_1.CustomerBalanceSummaryService,
            CustomerBalanceSummaryTableInjectable_1.CustomerBalanceSummaryTableInjectable,
            CustomerBalanceSummaryRepository_1.CustomerBalanceSummaryRepository,
        ],
    })
], CustomerBalanceSummaryModule);
//# sourceMappingURL=CustomerBalanceSummary.module.js.map