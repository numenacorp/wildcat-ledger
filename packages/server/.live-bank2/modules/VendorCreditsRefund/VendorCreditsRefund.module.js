"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VendorCreditsRefundModule = void 0;
const common_1 = require("@nestjs/common");
const GetRefundVendorCredit_service_1 = require("./queries/GetRefundVendorCredit.service");
const GetRefundVendorCredits_service_1 = require("./queries/GetRefundVendorCredits.service");
const DeleteRefundVendorCredit_service_1 = require("./commands/DeleteRefundVendorCredit.service");
const VendorCreditsRefund_controller_1 = require("./VendorCreditsRefund.controller");
const VendorCreditsRefund_application_1 = require("./VendorCreditsRefund.application");
const CreateRefundVendorCredit_service_1 = require("./commands/CreateRefundVendorCredit.service");
const Warehouses_module_1 = require("../Warehouses/Warehouses.module");
const Branches_module_1 = require("../Branches/Branches.module");
const RefundVendorCreditGLEntries_1 = require("./commands/RefundVendorCreditGLEntries");
const RefundVendorCreditGLEntriesSubscriber_1 = require("./subscribers/RefundVendorCreditGLEntriesSubscriber");
const RefundSyncCreditRefundedAmount_service_1 = require("./commands/RefundSyncCreditRefundedAmount.service");
const RefundSyncVendorCreditBalanceSubscriber_1 = require("./subscribers/RefundSyncVendorCreditBalanceSubscriber");
const Ledger_module_1 = require("../Ledger/Ledger.module");
const Accounts_module_1 = require("../Accounts/Accounts.module");
let VendorCreditsRefundModule = class VendorCreditsRefundModule {
};
exports.VendorCreditsRefundModule = VendorCreditsRefundModule;
exports.VendorCreditsRefundModule = VendorCreditsRefundModule = __decorate([
    (0, common_1.Module)({
        imports: [Warehouses_module_1.WarehousesModule, Branches_module_1.BranchesModule, Ledger_module_1.LedgerModule, Accounts_module_1.AccountsModule],
        providers: [
            GetRefundVendorCredit_service_1.GetRefundVendorCreditService,
            GetRefundVendorCredits_service_1.GetRefundVendorCreditsService,
            DeleteRefundVendorCredit_service_1.DeleteRefundVendorCreditService,
            CreateRefundVendorCredit_service_1.CreateRefundVendorCredit,
            VendorCreditsRefund_application_1.VendorCreditsRefundApplication,
            RefundVendorCreditGLEntries_1.RefundVendorCreditGLEntries,
            RefundVendorCreditGLEntriesSubscriber_1.RefundVendorCreditGLEntriesSubscriber,
            RefundSyncCreditRefundedAmount_service_1.RefundSyncCreditRefundedAmount,
            RefundSyncVendorCreditBalanceSubscriber_1.RefundSyncVendorCreditBalanceSubscriber,
        ],
        controllers: [VendorCreditsRefund_controller_1.VendorCreditsRefundController],
    })
], VendorCreditsRefundModule);
//# sourceMappingURL=VendorCreditsRefund.module.js.map