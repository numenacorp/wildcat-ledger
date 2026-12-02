"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CashflowStatementModule = void 0;
const common_1 = require("@nestjs/common");
const CashflowSheetMeta_1 = require("./CashflowSheetMeta");
const CashFlowRepository_1 = require("./CashFlowRepository");
const CashflowTablePdfInjectable_1 = require("./CashflowTablePdfInjectable");
const CashflowExportInjectable_1 = require("./CashflowExportInjectable");
const Cashflow_controller_1 = require("./Cashflow.controller");
const FinancialSheetCommon_module_1 = require("../../common/FinancialSheetCommon.module");
const CashflowTableInjectable_1 = require("./CashflowTableInjectable");
const CashFlowService_1 = require("./CashFlowService");
const Tenancy_module_1 = require("../../../Tenancy/Tenancy.module");
const CashflowSheetApplication_1 = require("./CashflowSheetApplication");
let CashflowStatementModule = class CashflowStatementModule {
};
exports.CashflowStatementModule = CashflowStatementModule;
exports.CashflowStatementModule = CashflowStatementModule = __decorate([
    (0, common_1.Module)({
        imports: [Tenancy_module_1.TenancyModule, FinancialSheetCommon_module_1.FinancialSheetCommonModule],
        providers: [
            CashFlowRepository_1.CashFlowRepository,
            CashflowSheetMeta_1.CashflowSheetMeta,
            CashFlowService_1.CashFlowStatementService,
            CashflowTablePdfInjectable_1.CashflowTablePdfInjectable,
            CashflowExportInjectable_1.CashflowExportInjectable,
            CashflowTableInjectable_1.CashflowTableInjectable,
            CashflowSheetApplication_1.CashflowSheetApplication,
        ],
        controllers: [Cashflow_controller_1.CashflowController],
    })
], CashflowStatementModule);
//# sourceMappingURL=CashflowStatement.module.js.map