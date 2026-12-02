"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionsByCustomerModule = void 0;
const common_1 = require("@nestjs/common");
const TransactionsByCustomersExportInjectable_1 = require("./TransactionsByCustomersExportInjectable");
const TransactionsByCustomersPdf_1 = require("./TransactionsByCustomersPdf");
const TransactionsByCustomersRepository_1 = require("./TransactionsByCustomersRepository");
const TransactionsByCustomersService_1 = require("./TransactionsByCustomersService");
const TransactionsByCustomersTableInjectable_1 = require("./TransactionsByCustomersTableInjectable");
const TransactionsByCustomersMeta_1 = require("./TransactionsByCustomersMeta");
const Tenancy_module_1 = require("../../../Tenancy/Tenancy.module");
const FinancialSheetCommon_module_1 = require("../../common/FinancialSheetCommon.module");
const Accounts_module_1 = require("../../../Accounts/Accounts.module");
const TransactionsByCustomer_controller_1 = require("./TransactionsByCustomer.controller");
const TransactionsByCustomersApplication_1 = require("./TransactionsByCustomersApplication");
let TransactionsByCustomerModule = class TransactionsByCustomerModule {
};
exports.TransactionsByCustomerModule = TransactionsByCustomerModule;
exports.TransactionsByCustomerModule = TransactionsByCustomerModule = __decorate([
    (0, common_1.Module)({
        imports: [Tenancy_module_1.TenancyModule, FinancialSheetCommon_module_1.FinancialSheetCommonModule, Accounts_module_1.AccountsModule],
        providers: [
            TransactionsByCustomersApplication_1.TransactionsByCustomerApplication,
            TransactionsByCustomersRepository_1.TransactionsByCustomersRepository,
            TransactionsByCustomersTableInjectable_1.TransactionsByCustomersTableInjectable,
            TransactionsByCustomersExportInjectable_1.TransactionsByCustomersExportInjectable,
            TransactionsByCustomersService_1.TransactionsByCustomersSheet,
            TransactionsByCustomersPdf_1.TransactionsByCustomersPdf,
            TransactionsByCustomersMeta_1.TransactionsByCustomersMeta,
        ],
        controllers: [TransactionsByCustomer_controller_1.TransactionsByCustomerController],
    })
], TransactionsByCustomerModule);
//# sourceMappingURL=TransactionsByCustomer.module.js.map