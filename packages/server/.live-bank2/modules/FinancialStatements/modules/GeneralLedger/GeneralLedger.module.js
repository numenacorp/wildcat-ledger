"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GeneralLedgerModule = void 0;
const common_1 = require("@nestjs/common");
const GeneralLedgerRepository_1 = require("./GeneralLedgerRepository");
const GeneralLedgerApplication_1 = require("./GeneralLedgerApplication");
const GeneralLedgerPdf_1 = require("./GeneralLedgerPdf");
const GeneralLedgerExport_1 = require("./GeneralLedgerExport");
const GeneralLedgerTableInjectable_1 = require("./GeneralLedgerTableInjectable");
const GeneralLedgerService_1 = require("./GeneralLedgerService");
const GeneralLedger_controller_1 = require("./GeneralLedger.controller");
const FinancialSheetCommon_module_1 = require("../../common/FinancialSheetCommon.module");
const GeneralLedgerMeta_1 = require("./GeneralLedgerMeta");
const Accounts_module_1 = require("../../../Accounts/Accounts.module");
const Tenancy_module_1 = require("../../../Tenancy/Tenancy.module");
let GeneralLedgerModule = class GeneralLedgerModule {
};
exports.GeneralLedgerModule = GeneralLedgerModule;
exports.GeneralLedgerModule = GeneralLedgerModule = __decorate([
    (0, common_1.Module)({
        imports: [Tenancy_module_1.TenancyModule, FinancialSheetCommon_module_1.FinancialSheetCommonModule, Accounts_module_1.AccountsModule],
        providers: [
            GeneralLedgerRepository_1.GeneralLedgerRepository,
            GeneralLedgerApplication_1.GeneralLedgerApplication,
            GeneralLedgerPdf_1.GeneralLedgerPdf,
            GeneralLedgerExport_1.GeneralLedgerExportInjectable,
            GeneralLedgerTableInjectable_1.GeneralLedgerTableInjectable,
            GeneralLedgerService_1.GeneralLedgerService,
            GeneralLedgerMeta_1.GeneralLedgerMeta,
        ],
        controllers: [GeneralLedger_controller_1.GeneralLedgerController],
    })
], GeneralLedgerModule);
//# sourceMappingURL=GeneralLedger.module.js.map