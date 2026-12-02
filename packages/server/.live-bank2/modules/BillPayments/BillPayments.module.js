"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BillPaymentsModule = void 0;
const common_1 = require("@nestjs/common");
const BillPaymentsApplication_service_1 = require("./BillPaymentsApplication.service");
const CreateBillPayment_service_1 = require("./commands/CreateBillPayment.service");
const EditBillPayment_service_1 = require("./commands/EditBillPayment.service");
const GetBillPayment_service_1 = require("./queries/GetBillPayment.service");
const DeleteBillPayment_service_1 = require("./commands/DeleteBillPayment.service");
const BillPaymentBillSync_service_1 = require("./commands/BillPaymentBillSync.service");
const GetPaymentBills_service_1 = require("./queries/GetPaymentBills.service");
const BillPaymentValidators_service_1 = require("./commands/BillPaymentValidators.service");
const CommandBillPaymentDTOTransformer_service_1 = require("./commands/CommandBillPaymentDTOTransformer.service");
const Tenancy_module_1 = require("../Tenancy/Tenancy.module");
const BranchTransactionDTOTransform_1 = require("../Branches/integrations/BranchTransactionDTOTransform");
const BranchesSettings_1 = require("../Branches/BranchesSettings");
const BillPayments_controller_1 = require("./BillPayments.controller");
const BillPaymentGLEntries_1 = require("./commands/BillPaymentGLEntries");
const BillPaymentGLEntriesSubscriber_1 = require("./subscribers/BillPaymentGLEntriesSubscriber");
const BillPaymentBillSyncSubscriber_1 = require("./subscribers/BillPaymentBillSyncSubscriber");
const Ledger_module_1 = require("../Ledger/Ledger.module");
const Accounts_module_1 = require("../Accounts/Accounts.module");
const BillPaymentsExportable_1 = require("./queries/BillPaymentsExportable");
const BillPaymentsImportable_1 = require("./commands/BillPaymentsImportable");
const GetBillPayments_service_1 = require("./queries/GetBillPayments.service");
const DynamicList_module_1 = require("../DynamicListing/DynamicList.module");
const BillPaymentsPages_service_1 = require("./commands/BillPaymentsPages.service");
const BulkDeleteBillPayments_service_1 = require("./BulkDeleteBillPayments.service");
const ValidateBulkDeleteBillPayments_service_1 = require("./ValidateBulkDeleteBillPayments.service");
let BillPaymentsModule = class BillPaymentsModule {
};
exports.BillPaymentsModule = BillPaymentsModule;
exports.BillPaymentsModule = BillPaymentsModule = __decorate([
    (0, common_1.Module)({
        imports: [Tenancy_module_1.TenancyModule, Ledger_module_1.LedgerModule, Accounts_module_1.AccountsModule, DynamicList_module_1.DynamicListModule],
        providers: [
            BillPaymentsApplication_service_1.BillPaymentsApplication,
            CreateBillPayment_service_1.CreateBillPaymentService,
            EditBillPayment_service_1.EditBillPayment,
            GetBillPayment_service_1.GetBillPayment,
            DeleteBillPayment_service_1.DeleteBillPayment,
            BulkDeleteBillPayments_service_1.BulkDeleteBillPaymentsService,
            ValidateBulkDeleteBillPayments_service_1.ValidateBulkDeleteBillPaymentsService,
            BillPaymentBillSync_service_1.BillPaymentBillSync,
            GetPaymentBills_service_1.GetPaymentBills,
            BillPaymentValidators_service_1.BillPaymentValidators,
            CommandBillPaymentDTOTransformer_service_1.CommandBillPaymentDTOTransformer,
            BranchTransactionDTOTransform_1.BranchTransactionDTOTransformer,
            BranchesSettings_1.BranchesSettingsService,
            BillPaymentGLEntries_1.BillPaymentGLEntries,
            BillPaymentGLEntriesSubscriber_1.BillPaymentGLEntriesSubscriber,
            BillPaymentBillSyncSubscriber_1.BillPaymentBillSyncSubscriber,
            BillPaymentsExportable_1.BillPaymentsExportable,
            BillPaymentsImportable_1.BillPaymentsImportable,
            GetBillPayments_service_1.GetBillPaymentsService,
            BillPaymentsPages_service_1.BillPaymentsPages,
        ],
        exports: [
            BillPaymentValidators_service_1.BillPaymentValidators,
            CreateBillPayment_service_1.CreateBillPaymentService,
            BillPaymentsExportable_1.BillPaymentsExportable,
            BillPaymentsImportable_1.BillPaymentsImportable,
        ],
        controllers: [BillPayments_controller_1.BillPaymentsController],
    })
], BillPaymentsModule);
//# sourceMappingURL=BillPayments.module.js.map