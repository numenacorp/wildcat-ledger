"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JournalSheetModule = void 0;
const common_1 = require("@nestjs/common");
const JournalSheet_controller_1 = require("./JournalSheet.controller");
const JournalSheetApplication_1 = require("./JournalSheetApplication");
const JournalSheetPdfInjectable_1 = require("./JournalSheetPdfInjectable");
const JournalSheetExport_1 = require("./JournalSheetExport");
const JournalSheetService_1 = require("./JournalSheetService");
const JournalSheetTableInjectable_1 = require("./JournalSheetTableInjectable");
const JournalSheetRepository_1 = require("./JournalSheetRepository");
const JournalSheetMeta_1 = require("./JournalSheetMeta");
const FinancialSheetCommon_module_1 = require("../../common/FinancialSheetCommon.module");
const Tenancy_module_1 = require("../../../Tenancy/Tenancy.module");
const Accounts_module_1 = require("../../../Accounts/Accounts.module");
let JournalSheetModule = class JournalSheetModule {
};
exports.JournalSheetModule = JournalSheetModule;
exports.JournalSheetModule = JournalSheetModule = __decorate([
    (0, common_1.Module)({
        imports: [Tenancy_module_1.TenancyModule, FinancialSheetCommon_module_1.FinancialSheetCommonModule, Accounts_module_1.AccountsModule],
        controllers: [JournalSheet_controller_1.JournalSheetController],
        providers: [
            JournalSheetApplication_1.JournalSheetApplication,
            JournalSheetTableInjectable_1.JournalSheetTableInjectable,
            JournalSheetService_1.JournalSheetService,
            JournalSheetExport_1.JournalSheetExportInjectable,
            JournalSheetPdfInjectable_1.JournalSheetPdfInjectable,
            JournalSheetRepository_1.JournalSheetRepository,
            JournalSheetMeta_1.JournalSheetMeta,
        ],
    })
], JournalSheetModule);
//# sourceMappingURL=JournalSheet.module.js.map