"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankingCategorizeModule = void 0;
const common_1 = require("@nestjs/common");
const CreateUncategorizedTransaction_service_1 = require("./commands/CreateUncategorizedTransaction.service");
const CategorizeTransactionAsExpense_1 = require("./commands/CategorizeTransactionAsExpense");
const BankingTransactions_module_1 = require("../BankingTransactions/BankingTransactions.module");
const Expenses_module_1 = require("../Expenses/Expenses.module");
const UncategorizedTransactionsImportable_1 = require("./commands/UncategorizedTransactionsImportable");
const BankingCategorize_controller_1 = require("./BankingCategorize.controller");
const BankingCategorize_application_1 = require("./BankingCategorize.application");
const CategorizeBankTransaction_1 = require("./commands/CategorizeBankTransaction");
const UncategorizeBankTransaction_service_1 = require("./commands/UncategorizeBankTransaction.service");
const UncategorizeBankTransactionsBulk_service_1 = require("./commands/UncategorizeBankTransactionsBulk.service");
let BankingCategorizeModule = class BankingCategorizeModule {
};
exports.BankingCategorizeModule = BankingCategorizeModule;
exports.BankingCategorizeModule = BankingCategorizeModule = __decorate([
    (0, common_1.Module)({
        imports: [
            BankingTransactions_module_1.BankingTransactionsModule,
            Expenses_module_1.ExpensesModule,
            (0, common_1.forwardRef)(() => BankingTransactions_module_1.BankingTransactionsModule),
        ],
        providers: [
            CreateUncategorizedTransaction_service_1.CreateUncategorizedTransactionService,
            CategorizeTransactionAsExpense_1.CategorizeTransactionAsExpense,
            UncategorizedTransactionsImportable_1.UncategorizedTransactionsImportable,
            BankingCategorize_application_1.BankingCategorizeApplication,
            CategorizeBankTransaction_1.CategorizeBankTransaction,
            UncategorizeBankTransaction_service_1.UncategorizeBankTransactionService,
            UncategorizeBankTransactionsBulk_service_1.UncategorizeBankTransactionsBulk,
        ],
        exports: [
            CreateUncategorizedTransaction_service_1.CreateUncategorizedTransactionService,
            CategorizeTransactionAsExpense_1.CategorizeTransactionAsExpense,
            BankingCategorize_application_1.BankingCategorizeApplication,
            CategorizeBankTransaction_1.CategorizeBankTransaction,
            UncategorizeBankTransaction_service_1.UncategorizeBankTransactionService,
            UncategorizeBankTransactionsBulk_service_1.UncategorizeBankTransactionsBulk,
        ],
        controllers: [BankingCategorize_controller_1.BankingCategorizeController],
    })
], BankingCategorizeModule);
//# sourceMappingURL=BankingCategorize.module.js.map