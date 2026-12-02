"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionsByReferenceModule = void 0;
const common_1 = require("@nestjs/common");
const TransactionsByReferenceApplication_1 = require("./TransactionsByReferenceApplication");
const TransactionsByReferenceRepository_1 = require("./TransactionsByReferenceRepository");
const TransactionsByReference_service_1 = require("./TransactionsByReference.service");
const TransactionsByReference_controller_1 = require("./TransactionsByReference.controller");
const Tenancy_module_1 = require("../../../Tenancy/Tenancy.module");
const FinancialSheetCommon_module_1 = require("../../common/FinancialSheetCommon.module");
const Accounts_module_1 = require("../../../Accounts/Accounts.module");
let TransactionsByReferenceModule = class TransactionsByReferenceModule {
};
exports.TransactionsByReferenceModule = TransactionsByReferenceModule;
exports.TransactionsByReferenceModule = TransactionsByReferenceModule = __decorate([
    (0, common_1.Module)({
        imports: [Tenancy_module_1.TenancyModule, FinancialSheetCommon_module_1.FinancialSheetCommonModule, Accounts_module_1.AccountsModule],
        providers: [
            TransactionsByReferenceRepository_1.TransactionsByReferenceRepository,
            TransactionsByReferenceApplication_1.TransactionsByReferenceApplication,
            TransactionsByReference_service_1.TransactionsByReferenceService,
        ],
        controllers: [TransactionsByReference_controller_1.TransactionsByReferenceController],
    })
], TransactionsByReferenceModule);
//# sourceMappingURL=TransactionByReference.module.js.map