"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankingTransactionsModule = void 0;
const common_1 = require("@nestjs/common");
const Tenancy_module_1 = require("../Tenancy/TenancyModels/Tenancy.module");
const UncategorizedBankTransaction_1 = require("./models/UncategorizedBankTransaction");
const BankTransactionLine_1 = require("./models/BankTransactionLine");
const BankTransaction_1 = require("./models/BankTransaction");
const BankTransactionAutoIncrement_service_1 = require("./commands/BankTransactionAutoIncrement.service");
const CashflowTransactionSubscriber_1 = require("./subscribers/CashflowTransactionSubscriber");
const DecrementUncategorizedTransactionOnCategorize_1 = require("./subscribers/DecrementUncategorizedTransactionOnCategorize");
const DeleteCashflowTransactionOnUncategorize_1 = require("./subscribers/DeleteCashflowTransactionOnUncategorize");
const PreventDeleteTransactionsOnDelete_1 = require("./subscribers/PreventDeleteTransactionsOnDelete");
const ValidateDeleteBankAccountTransactions_service_1 = require("./commands/ValidateDeleteBankAccountTransactions.service");
const BankTransactionGLEntries_1 = require("./commands/BankTransactionGLEntries");
const BankingTransactionsApplication_service_1 = require("./BankingTransactionsApplication.service");
const AutoIncrementOrders_module_1 = require("../AutoIncrementOrders/AutoIncrementOrders.module");
const DeleteCashflowTransaction_service_1 = require("./commands/DeleteCashflowTransaction.service");
const CreateBankTransaction_service_1 = require("./commands/CreateBankTransaction.service");
const GetBankTransaction_service_1 = require("./queries/GetBankTransaction.service");
const CommandCasflowValidator_service_1 = require("./commands/CommandCasflowValidator.service");
const BranchTransactionDTOTransform_1 = require("../Branches/integrations/BranchTransactionDTOTransform");
const Branches_module_1 = require("../Branches/Branches.module");
const RemovePendingUncategorizedTransaction_service_1 = require("./commands/RemovePendingUncategorizedTransaction.service");
const BankingTransactions_controller_1 = require("./controllers/BankingTransactions.controller");
const GetBankAccounts_service_1 = require("./queries/GetBankAccounts.service");
const DynamicList_module_1 = require("../DynamicListing/DynamicList.module");
const BankAccount_1 = require("./models/BankAccount");
const Ledger_module_1 = require("../Ledger/Ledger.module");
const Tenancy_module_2 = require("../Tenancy/Tenancy.module");
const GetBankAccountTransactions_service_1 = require("./queries/GetBankAccountTransactions/GetBankAccountTransactions.service");
const GetBankAccountTransactionsRepo_service_1 = require("./queries/GetBankAccountTransactions/GetBankAccountTransactionsRepo.service");
const GetUncategorizedTransactions_1 = require("./queries/GetUncategorizedTransactions");
const GetUncategorizedBankTransaction_service_1 = require("./queries/GetUncategorizedBankTransaction.service");
const BankingUncategorizedTransactions_controller_1 = require("./controllers/BankingUncategorizedTransactions.controller");
const BankingPendingTransactions_controller_1 = require("./controllers/BankingPendingTransactions.controller");
const GetPendingBankAccountTransaction_service_1 = require("./queries/GetPendingBankAccountTransaction.service");
const GetAutofillCategorizeTransaction_service_1 = require("./queries/GetAutofillCategorizeTransaction/GetAutofillCategorizeTransaction.service");
const models = [
    (0, Tenancy_module_1.RegisterTenancyModel)(UncategorizedBankTransaction_1.UncategorizedBankTransaction),
    (0, Tenancy_module_1.RegisterTenancyModel)(BankTransaction_1.BankTransaction),
    (0, Tenancy_module_1.RegisterTenancyModel)(BankTransactionLine_1.BankTransactionLine),
    (0, Tenancy_module_1.RegisterTenancyModel)(BankAccount_1.BankAccount),
];
let BankingTransactionsModule = class BankingTransactionsModule {
};
exports.BankingTransactionsModule = BankingTransactionsModule;
exports.BankingTransactionsModule = BankingTransactionsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            AutoIncrementOrders_module_1.AutoIncrementOrdersModule,
            Ledger_module_1.LedgerModule,
            Branches_module_1.BranchesModule,
            DynamicList_module_1.DynamicListModule,
            Tenancy_module_2.TenancyModule,
            ...models,
        ],
        controllers: [
            BankingTransactions_controller_1.BankingTransactionsController,
            BankingUncategorizedTransactions_controller_1.BankingUncategorizedTransactionsController,
            BankingPendingTransactions_controller_1.BankingPendingTransactionsController,
        ],
        providers: [
            BankTransactionAutoIncrement_service_1.BankTransactionAutoIncrement,
            BankTransactionGLEntries_1.BankTransactionGLEntriesService,
            ValidateDeleteBankAccountTransactions_service_1.ValidateDeleteBankAccountTransactions,
            CashflowTransactionSubscriber_1.BankingTransactionGLEntriesSubscriber,
            DecrementUncategorizedTransactionOnCategorize_1.DecrementUncategorizedTransactionOnCategorizeSubscriber,
            DeleteCashflowTransactionOnUncategorize_1.DeleteCashflowTransactionOnUncategorizeSubscriber,
            PreventDeleteTransactionsOnDelete_1.PreventDeleteTransactionOnDeleteSubscriber,
            BankingTransactionsApplication_service_1.BankingTransactionsApplication,
            DeleteCashflowTransaction_service_1.DeleteCashflowTransaction,
            CreateBankTransaction_service_1.CreateBankTransactionService,
            GetBankTransaction_service_1.GetBankTransactionService,
            GetBankAccounts_service_1.GetBankAccountsService,
            CommandCasflowValidator_service_1.CommandBankTransactionValidator,
            BranchTransactionDTOTransform_1.BranchTransactionDTOTransformer,
            RemovePendingUncategorizedTransaction_service_1.RemovePendingUncategorizedTransaction,
            GetBankAccountTransactionsRepo_service_1.GetBankAccountTransactionsRepository,
            GetBankAccountTransactions_service_1.GetBankAccountTransactionsService,
            GetUncategorizedTransactions_1.GetUncategorizedTransactions,
            GetUncategorizedBankTransaction_service_1.GetUncategorizedBankTransactionService,
            GetPendingBankAccountTransaction_service_1.GetPendingBankAccountTransactions,
            GetAutofillCategorizeTransaction_service_1.GetAutofillCategorizeTransactionService,
        ],
        exports: [
            ...models,
            RemovePendingUncategorizedTransaction_service_1.RemovePendingUncategorizedTransaction,
            CommandCasflowValidator_service_1.CommandBankTransactionValidator,
            CreateBankTransaction_service_1.CreateBankTransactionService,
        ],
    })
], BankingTransactionsModule);
//# sourceMappingURL=BankingTransactions.module.js.map