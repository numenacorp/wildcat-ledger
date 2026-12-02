"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankingMatchingModule = void 0;
const common_1 = require("@nestjs/common");
const MatchedBankTransaction_1 = require("./models/MatchedBankTransaction");
const Tenancy_module_1 = require("../Tenancy/TenancyModels/Tenancy.module");
const BankingMatchingApplication_1 = require("./BankingMatchingApplication");
const GetMatchedTransactions_service_1 = require("./queries/GetMatchedTransactions.service");
const UnmatchMatchedTransaction_service_1 = require("./commands/UnmatchMatchedTransaction.service");
const GetMatchedTransactionsByBills_service_1 = require("./queries/GetMatchedTransactionsByBills.service");
const GetMatchedTransactionsByCashflow_1 = require("./queries/GetMatchedTransactionsByCashflow");
const GetMatchedTransactionsByExpenses_1 = require("./queries/GetMatchedTransactionsByExpenses");
const GetMatchedTransactionsByInvoices_service_1 = require("./queries/GetMatchedTransactionsByInvoices.service");
const ValidateMatchingOnExpenseDelete_1 = require("./events/ValidateMatchingOnExpenseDelete");
const ValidateMatchingOnPaymentReceivedDelete_1 = require("./events/ValidateMatchingOnPaymentReceivedDelete");
const DecrementUncategorizedTransactionsOnMatch_1 = require("./events/DecrementUncategorizedTransactionsOnMatch");
const ValidateMatchingOnPaymentMadeDelete_1 = require("./events/ValidateMatchingOnPaymentMadeDelete");
const ValidateMatchingOnManualJournalDelete_1 = require("./events/ValidateMatchingOnManualJournalDelete");
const ValidateMatchingOnCashflowDelete_1 = require("./events/ValidateMatchingOnCashflowDelete");
const BillPayments_module_1 = require("../BillPayments/BillPayments.module");
const BankingTransactions_module_1 = require("../BankingTransactions/BankingTransactions.module");
const PaymentsReceived_module_1 = require("../PaymentReceived/PaymentsReceived.module");
const MatchTransactions_1 = require("./commands/MatchTransactions");
const MatchTransactionsTypes_1 = require("./commands/MatchTransactionsTypes");
const GetMatchedTransactionsByManualJournals_service_1 = require("./queries/GetMatchedTransactionsByManualJournals.service");
const ValidateTransactionsMatched_service_1 = require("./commands/ValidateTransactionsMatched.service");
const BankingMatching_controller_1 = require("./BankingMatching.controller");
const models = [(0, Tenancy_module_1.RegisterTenancyModel)(MatchedBankTransaction_1.MatchedBankTransaction)];
let BankingMatchingModule = class BankingMatchingModule {
};
exports.BankingMatchingModule = BankingMatchingModule;
exports.BankingMatchingModule = BankingMatchingModule = __decorate([
    (0, common_1.Module)({
        controllers: [BankingMatching_controller_1.BankingMatchingController],
        imports: [
            ...models,
            BillPayments_module_1.BillPaymentsModule,
            BankingTransactions_module_1.BankingTransactionsModule,
            PaymentsReceived_module_1.PaymentsReceivedModule,
        ],
        providers: [
            ValidateTransactionsMatched_service_1.ValidateTransactionMatched,
            MatchTransactions_1.MatchBankTransactions,
            MatchTransactionsTypes_1.MatchTransactionsTypes,
            GetMatchedTransactionsByBills_service_1.GetMatchedTransactionsByBills,
            GetMatchedTransactionsByCashflow_1.GetMatchedTransactionsByCashflow,
            GetMatchedTransactionsByExpenses_1.GetMatchedTransactionsByExpenses,
            GetMatchedTransactionsByInvoices_service_1.GetMatchedTransactionsByInvoices,
            GetMatchedTransactionsByManualJournals_service_1.GetMatchedTransactionsByManualJournals,
            BankingMatchingApplication_1.BankingMatchingApplication,
            GetMatchedTransactions_service_1.GetMatchedTransactions,
            UnmatchMatchedTransaction_service_1.UnmatchMatchedBankTransaction,
            ValidateMatchingOnExpenseDelete_1.ValidateMatchingOnExpenseDeleteSubscriber,
            ValidateMatchingOnPaymentReceivedDelete_1.ValidateMatchingOnPaymentReceivedDeleteSubscriber,
            DecrementUncategorizedTransactionsOnMatch_1.DecrementUncategorizedTransactionOnMatchingSubscriber,
            ValidateMatchingOnPaymentMadeDelete_1.ValidateMatchingOnPaymentMadeDeleteSubscriber,
            ValidateMatchingOnManualJournalDelete_1.ValidateMatchingOnManualJournalDeleteSubscriber,
            ValidateMatchingOnCashflowDelete_1.ValidateMatchingOnCashflowDeleteSubscriber,
        ],
        exports: [...models],
    })
], BankingMatchingModule);
//# sourceMappingURL=BankingMatching.module.js.map