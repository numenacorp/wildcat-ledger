"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BalanceSheetModule = void 0;
const common_1 = require("@nestjs/common");
const BalanceSheetInjectable_1 = require("./BalanceSheetInjectable");
const BalanceSheetApplication_1 = require("./BalanceSheetApplication");
const BalanceSheetTableInjectable_1 = require("./BalanceSheetTableInjectable");
const BalanceSheetExportInjectable_1 = require("./BalanceSheetExportInjectable");
const BalanceSheetMeta_1 = require("./BalanceSheetMeta");
const BalanceSheetPdfInjectable_1 = require("./BalanceSheetPdfInjectable");
const Tenancy_module_1 = require("../../../Tenancy/Tenancy.module");
const FinancialSheetCommon_module_1 = require("../../common/FinancialSheetCommon.module");
const BalanceSheet_controller_1 = require("./BalanceSheet.controller");
const BalanceSheetRepository_1 = require("./BalanceSheetRepository");
const Accounts_module_1 = require("../../../Accounts/Accounts.module");
let BalanceSheetModule = class BalanceSheetModule {
};
exports.BalanceSheetModule = BalanceSheetModule;
exports.BalanceSheetModule = BalanceSheetModule = __decorate([
    (0, common_1.Module)({
        imports: [Tenancy_module_1.TenancyModule, FinancialSheetCommon_module_1.FinancialSheetCommonModule, Accounts_module_1.AccountsModule],
        controllers: [BalanceSheet_controller_1.BalanceSheetStatementController],
        providers: [
            BalanceSheetRepository_1.BalanceSheetRepository,
            BalanceSheetInjectable_1.BalanceSheetInjectable,
            BalanceSheetTableInjectable_1.BalanceSheetTableInjectable,
            BalanceSheetExportInjectable_1.BalanceSheetExportInjectable,
            BalanceSheetMeta_1.BalanceSheetMetaInjectable,
            BalanceSheetApplication_1.BalanceSheetApplication,
            BalanceSheetPdfInjectable_1.BalanceSheetPdfInjectable,
        ],
        exports: [BalanceSheetInjectable_1.BalanceSheetInjectable],
    })
], BalanceSheetModule);
//# sourceMappingURL=BalanceSheet.module.js.map