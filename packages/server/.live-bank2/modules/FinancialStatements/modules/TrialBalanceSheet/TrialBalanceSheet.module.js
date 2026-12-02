"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrialBalanceSheetModule = void 0;
const common_1 = require("@nestjs/common");
const TrialBalanceExportInjectable_1 = require("./TrialBalanceExportInjectable");
const TrialBalanceSheet_controller_1 = require("./TrialBalanceSheet.controller");
const TrialBalanceSheetApplication_1 = require("./TrialBalanceSheetApplication");
const TrialBalanceSheetInjectable_1 = require("./TrialBalanceSheetInjectable");
const TrialBalanceSheetTableInjectable_1 = require("./TrialBalanceSheetTableInjectable");
const TrialBalanceSheetMeta_1 = require("./TrialBalanceSheetMeta");
const TrialBalanceSheetRepository_1 = require("./TrialBalanceSheetRepository");
const Tenancy_module_1 = require("../../../Tenancy/Tenancy.module");
const TrialBalanceSheetPdfInjectsable_1 = require("./TrialBalanceSheetPdfInjectsable");
const FinancialSheetCommon_module_1 = require("../../common/FinancialSheetCommon.module");
const Accounts_module_1 = require("../../../Accounts/Accounts.module");
let TrialBalanceSheetModule = class TrialBalanceSheetModule {
};
exports.TrialBalanceSheetModule = TrialBalanceSheetModule;
exports.TrialBalanceSheetModule = TrialBalanceSheetModule = __decorate([
    (0, common_1.Module)({
        imports: [Tenancy_module_1.TenancyModule, FinancialSheetCommon_module_1.FinancialSheetCommonModule, Accounts_module_1.AccountsModule],
        providers: [
            TrialBalanceSheetApplication_1.TrialBalanceSheetApplication,
            TrialBalanceSheetInjectable_1.TrialBalanceSheetService,
            TrialBalanceSheetTableInjectable_1.TrialBalanceSheetTableInjectable,
            TrialBalanceExportInjectable_1.TrialBalanceExportInjectable,
            TrialBalanceSheetMeta_1.TrialBalanceSheetMeta,
            TrialBalanceSheetRepository_1.TrialBalanceSheetRepository,
            TrialBalanceSheetPdfInjectsable_1.TrialBalanceSheetPdfInjectable,
        ],
        controllers: [TrialBalanceSheet_controller_1.TrialBalanceSheetController],
    })
], TrialBalanceSheetModule);
//# sourceMappingURL=TrialBalanceSheet.module.js.map