"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionsByVendorModule = void 0;
const common_1 = require("@nestjs/common");
const TransactionsByVendor_controller_1 = require("./TransactionsByVendor.controller");
const TransactionsByVendorInjectable_1 = require("./TransactionsByVendorInjectable");
const TransactionsByVendorMeta_1 = require("./TransactionsByVendorMeta");
const TransactionsByVendorRepository_1 = require("./TransactionsByVendorRepository");
const TransactionsByVendorTableInjectable_1 = require("./TransactionsByVendorTableInjectable");
const TransactionsByVendorExportInjectable_1 = require("./TransactionsByVendorExportInjectable");
const TransactionsByVendorPdf_1 = require("./TransactionsByVendorPdf");
const TransactionsByVendorApplication_1 = require("./TransactionsByVendorApplication");
const FinancialSheetCommon_module_1 = require("../../common/FinancialSheetCommon.module");
const Tenancy_module_1 = require("../../../Tenancy/Tenancy.module");
const Accounts_module_1 = require("../../../Accounts/Accounts.module");
let TransactionsByVendorModule = class TransactionsByVendorModule {
};
exports.TransactionsByVendorModule = TransactionsByVendorModule;
exports.TransactionsByVendorModule = TransactionsByVendorModule = __decorate([
    (0, common_1.Module)({
        imports: [Tenancy_module_1.TenancyModule, FinancialSheetCommon_module_1.FinancialSheetCommonModule, Accounts_module_1.AccountsModule],
        controllers: [TransactionsByVendor_controller_1.TransactionsByVendorController],
        providers: [
            TransactionsByVendorInjectable_1.TransactionsByVendorsInjectable,
            TransactionsByVendorRepository_1.TransactionsByVendorRepository,
            TransactionsByVendorMeta_1.TransactionsByVendorMeta,
            TransactionsByVendorTableInjectable_1.TransactionsByVendorTableInjectable,
            TransactionsByVendorExportInjectable_1.TransactionsByVendorExportInjectable,
            TransactionsByVendorPdf_1.TransactionsByVendorsPdf,
            TransactionsByVendorApplication_1.TransactionsByVendorApplication,
        ],
        exports: [TransactionsByVendorApplication_1.TransactionsByVendorApplication],
    })
], TransactionsByVendorModule);
//# sourceMappingURL=TransactionsByVendor.module.js.map