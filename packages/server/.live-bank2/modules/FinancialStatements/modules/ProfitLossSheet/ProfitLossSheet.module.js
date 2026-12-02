"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfitLossSheetModule = void 0;
const common_1 = require("@nestjs/common");
const ProfitLossSheetService_1 = require("./ProfitLossSheetService");
const ProfitLossSheetExportInjectable_1 = require("./ProfitLossSheetExportInjectable");
const ProfitLossTablePdfInjectable_1 = require("./ProfitLossTablePdfInjectable");
const ProfitLossSheetTableInjectable_1 = require("./ProfitLossSheetTableInjectable");
const ProfitLossSheetMeta_1 = require("./ProfitLossSheetMeta");
const ProfitLossSheetRepository_1 = require("./ProfitLossSheetRepository");
const Accounts_module_1 = require("../../../Accounts/Accounts.module");
const FinancialSheetCommon_module_1 = require("../../common/FinancialSheetCommon.module");
const Tenancy_module_1 = require("../../../Tenancy/Tenancy.module");
const ProfitLossSheet_controller_1 = require("./ProfitLossSheet.controller");
const ProfitLossSheetApplication_1 = require("./ProfitLossSheetApplication");
let ProfitLossSheetModule = class ProfitLossSheetModule {
};
exports.ProfitLossSheetModule = ProfitLossSheetModule;
exports.ProfitLossSheetModule = ProfitLossSheetModule = __decorate([
    (0, common_1.Module)({
        imports: [Tenancy_module_1.TenancyModule, FinancialSheetCommon_module_1.FinancialSheetCommonModule, Accounts_module_1.AccountsModule],
        controllers: [ProfitLossSheet_controller_1.ProfitLossSheetController],
        providers: [
            ProfitLossSheetApplication_1.ProfitLossSheetApplication,
            ProfitLossSheetService_1.ProfitLossSheetService,
            ProfitLossSheetExportInjectable_1.ProfitLossSheetExportInjectable,
            ProfitLossTablePdfInjectable_1.ProfitLossTablePdfInjectable,
            ProfitLossSheetTableInjectable_1.ProfitLossSheetTableInjectable,
            ProfitLossSheetMeta_1.ProfitLossSheetMeta,
            ProfitLossSheetRepository_1.ProfitLossSheetRepository,
        ],
    })
], ProfitLossSheetModule);
//# sourceMappingURL=ProfitLossSheet.module.js.map