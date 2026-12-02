"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BranchesModule = void 0;
const common_1 = require("@nestjs/common");
const Tenancy_module_1 = require("../Tenancy/Tenancy.module");
const TenancyDB_module_1 = require("../Tenancy/TenancyDB/TenancyDB.module");
const Branches_controller_1 = require("./Branches.controller");
const CreateBranch_service_1 = require("./commands/CreateBranch.service");
const DeleteBranch_service_1 = require("./commands/DeleteBranch.service");
const EditBranch_service_1 = require("./commands/EditBranch.service");
const MarkBranchAsPrimary_service_1 = require("./commands/MarkBranchAsPrimary.service");
const GetBranch_service_1 = require("./queries/GetBranch.service");
const GetBranches_service_1 = require("./queries/GetBranches.service");
const ActivateBranchesFeature_service_1 = require("./commands/ActivateBranchesFeature.service");
const BranchesApplication_service_1 = require("./BranchesApplication.service");
const BranchesSettings_1 = require("./BranchesSettings");
const BranchCommandValidator_service_1 = require("./commands/BranchCommandValidator.service");
const BranchTransactionDTOTransform_1 = require("./integrations/BranchTransactionDTOTransform");
const ManualJournalDTOTransformer_service_1 = require("./integrations/ManualJournals/ManualJournalDTOTransformer.service");
const BillBranchSubscriber_1 = require("./subscribers/Validators/BillBranchSubscriber");
const InventoryAdjustmentBranchValidatorSubscriber_1 = require("./subscribers/Validators/InventoryAdjustmentBranchValidatorSubscriber");
const ExpenseBranchSubscriber_1 = require("./subscribers/Validators/ExpenseBranchSubscriber");
const CreditNoteBranchesSubscriber_1 = require("./subscribers/Validators/CreditNoteBranchesSubscriber");
const CreditNoteRefundBranchSubscriber_1 = require("./subscribers/Validators/CreditNoteRefundBranchSubscriber");
const ContactOpeningBalanceBranchSubscriber_1 = require("./subscribers/Validators/ContactOpeningBalanceBranchSubscriber");
const ManualJournalBranchSubscriber_1 = require("./subscribers/Validators/ManualJournalBranchSubscriber");
const SaleEstimateMultiBranchesSubscriber_1 = require("./subscribers/Validators/SaleEstimateMultiBranchesSubscriber");
const PaymentMadeBranchSubscriber_1 = require("./subscribers/Validators/PaymentMadeBranchSubscriber");
const PaymentReceiveBranchSubscriber_1 = require("./subscribers/Validators/PaymentReceiveBranchSubscriber");
const SaleReceiptBranchesSubscriber_1 = require("./subscribers/Validators/SaleReceiptBranchesSubscriber");
const VendorCreditBranchSubscriber_1 = require("./subscribers/Validators/VendorCreditBranchSubscriber");
const ValidateBranchExistance_1 = require("./integrations/ValidateBranchExistance");
const ManualJournalsBranchesValidator_1 = require("./integrations/ManualJournals/ManualJournalsBranchesValidator");
const CashflowActivateBranches_1 = require("./integrations/Cashflow/CashflowActivateBranches");
const ExpensesActivateBranches_1 = require("./integrations/Expense/ExpensesActivateBranches");
const BillBranchesActivate_1 = require("./integrations/Purchases/BillBranchesActivate");
const VendorCreditBranchesActivate_1 = require("./integrations/Purchases/VendorCreditBranchesActivate");
const PaymentMadeBranchesActivate_1 = require("./integrations/Purchases/PaymentMadeBranchesActivate");
const SaleInvoiceBranchesActivate_1 = require("./integrations/Sales/SaleInvoiceBranchesActivate");
const SaleReceiptBranchesActivate_1 = require("./integrations/Sales/SaleReceiptBranchesActivate");
const SaleEstimatesBranchesActivate_1 = require("./integrations/Sales/SaleEstimatesBranchesActivate");
const PaymentReceiveBranchesActivate_1 = require("./integrations/Sales/PaymentReceiveBranchesActivate");
const CreditNoteBranchesActivate_1 = require("./integrations/Sales/CreditNoteBranchesActivate");
const BillBranchesActivateSubscriber_1 = require("./subscribers/Activate/BillBranchesActivateSubscriber");
const VendorCreditBranchesActivateSubscriber_1 = require("./subscribers/Activate/VendorCreditBranchesActivateSubscriber");
const PaymentMadeBranchesActivateSubscriber_1 = require("./subscribers/Activate/PaymentMadeBranchesActivateSubscriber");
const CashflowBranchesActivateSubscriber_1 = require("./subscribers/Activate/CashflowBranchesActivateSubscriber");
const CreditNoteBranchesActivateSubscriber_1 = require("./subscribers/Activate/CreditNoteBranchesActivateSubscriber");
const ExpenseBranchesActivateSubscriber_1 = require("./subscribers/Activate/ExpenseBranchesActivateSubscriber");
const PaymentReceiveBranchesActivateSubscriber_1 = require("./subscribers/Activate/PaymentReceiveBranchesActivateSubscriber");
const SaleEstiamtesBranchesActivateSubscriber_1 = require("./subscribers/Activate/SaleEstiamtesBranchesActivateSubscriber");
const SaleInvoiceBranchesActivateSubscriber_1 = require("./subscribers/Activate/SaleInvoiceBranchesActivateSubscriber");
const SaleReceiptsBranchesActivateSubscriber_1 = require("./subscribers/Activate/SaleReceiptsBranchesActivateSubscriber");
const Features_module_1 = require("../Features/Features.module");
let BranchesModule = class BranchesModule {
};
exports.BranchesModule = BranchesModule;
exports.BranchesModule = BranchesModule = __decorate([
    (0, common_1.Module)({
        imports: [Tenancy_module_1.TenancyModule, TenancyDB_module_1.TenancyDatabaseModule, Features_module_1.FeaturesModule],
        controllers: [Branches_controller_1.BranchesController],
        providers: [
            CreateBranch_service_1.CreateBranchService,
            EditBranch_service_1.EditBranchService,
            DeleteBranch_service_1.DeleteBranchService,
            GetBranch_service_1.GetBranchService,
            GetBranches_service_1.GetBranchesService,
            MarkBranchAsPrimary_service_1.MarkBranchAsPrimaryService,
            ActivateBranchesFeature_service_1.ActivateBranches,
            BranchesApplication_service_1.BranchesApplication,
            BranchesSettings_1.BranchesSettingsService,
            BranchCommandValidator_service_1.BranchCommandValidator,
            BranchTransactionDTOTransform_1.BranchTransactionDTOTransformer,
            ManualJournalDTOTransformer_service_1.ManualJournalBranchesDTOTransformer,
            BillBranchSubscriber_1.BillBranchValidateSubscriber,
            CreditNoteBranchesSubscriber_1.CreditNoteBranchValidateSubscriber,
            CreditNoteRefundBranchSubscriber_1.CreditNoteRefundBranchValidateSubscriber,
            ContactOpeningBalanceBranchSubscriber_1.ContactBranchValidateSubscriber,
            ExpenseBranchSubscriber_1.ExpenseBranchValidateSubscriber,
            InventoryAdjustmentBranchValidatorSubscriber_1.InventoryAdjustmentBranchValidateSubscriber,
            ManualJournalBranchSubscriber_1.ManualJournalBranchValidateSubscriber,
            PaymentMadeBranchSubscriber_1.PaymentMadeBranchValidateSubscriber,
            PaymentReceiveBranchSubscriber_1.PaymentReceiveBranchValidateSubscriber,
            SaleEstimateMultiBranchesSubscriber_1.SaleEstimateBranchValidateSubscriber,
            SaleReceiptBranchesSubscriber_1.SaleReceiptBranchValidateSubscriber,
            VendorCreditBranchSubscriber_1.VendorCreditBranchValidateSubscriber,
            ValidateBranchExistance_1.ValidateBranchExistance,
            ManualJournalsBranchesValidator_1.ManualJournalBranchesValidator,
            CashflowActivateBranches_1.CashflowTransactionsActivateBranches,
            ExpensesActivateBranches_1.ExpensesActivateBranches,
            BillBranchesActivate_1.BillActivateBranches,
            VendorCreditBranchesActivate_1.VendorCreditActivateBranches,
            PaymentMadeBranchesActivate_1.BillPaymentsActivateBranches,
            SaleInvoiceBranchesActivate_1.SaleInvoiceActivateBranches,
            SaleReceiptBranchesActivate_1.SaleReceiptActivateBranches,
            SaleEstimatesBranchesActivate_1.SaleEstimateActivateBranches,
            PaymentReceiveBranchesActivate_1.PaymentReceiveActivateBranches,
            CreditNoteBranchesActivate_1.CreditNoteActivateBranches,
            BillBranchesActivateSubscriber_1.BillBranchesActivateSubscriber,
            VendorCreditBranchesActivateSubscriber_1.VendorCreditBranchesActivateSubscriber,
            PaymentMadeBranchesActivateSubscriber_1.PaymentMadeActivateBranchesSubscriber,
            CashflowBranchesActivateSubscriber_1.CashflowActivateBranchesSubscriber,
            CreditNoteBranchesActivateSubscriber_1.CreditNoteActivateBranchesSubscriber,
            ExpenseBranchesActivateSubscriber_1.ExpenseActivateBranchesSubscriber,
            PaymentReceiveBranchesActivateSubscriber_1.PaymentReceiveActivateBranchesSubscriber,
            SaleEstiamtesBranchesActivateSubscriber_1.SaleEstimatesActivateBranchesSubscriber,
            SaleInvoiceBranchesActivateSubscriber_1.SaleInvoicesActivateBranchesSubscriber,
            SaleReceiptsBranchesActivateSubscriber_1.SaleReceiptsActivateBranchesSubscriber,
        ],
        exports: [
            BranchesSettings_1.BranchesSettingsService,
            BranchTransactionDTOTransform_1.BranchTransactionDTOTransformer,
            ManualJournalDTOTransformer_service_1.ManualJournalBranchesDTOTransformer,
        ],
    })
], BranchesModule);
//# sourceMappingURL=Branches.module.js.map