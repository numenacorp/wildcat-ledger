"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankAccountsModule = void 0;
const common_1 = require("@nestjs/common");
const BankAccountsApplication_service_1 = require("./BankAccountsApplication.service");
const DisconnectBankAccount_service_1 = require("./commands/DisconnectBankAccount.service");
const RefreshBankAccount_service_1 = require("./commands/RefreshBankAccount.service");
const ResumeBankAccountFeeds_service_1 = require("./commands/ResumeBankAccountFeeds.service");
const PauseBankAccountFeeds_service_1 = require("./commands/PauseBankAccountFeeds.service");
const DeleteUncategorizedTransactionsOnAccountDeleting_1 = require("./subscribers/DeleteUncategorizedTransactionsOnAccountDeleting");
const DisconnectPlaidItemOnAccountDeleted_1 = require("./subscribers/DisconnectPlaidItemOnAccountDeleted");
const BankAccounts_controller_1 = require("./BankAccounts.controller");
const BankingPlaid_module_1 = require("../BankingPlaid/BankingPlaid.module");
const Plaid_module_1 = require("../Plaid/Plaid.module");
const BankRules_module_1 = require("../BankRules/BankRules.module");
const BankingTransactionsRegonize_module_1 = require("../BankingTranasctionsRegonize/BankingTransactionsRegonize.module");
const BankingTransactions_module_1 = require("../BankingTransactions/BankingTransactions.module");
const GetBankAccounts_1 = require("./queries/GetBankAccounts");
const DynamicList_module_1 = require("../DynamicListing/DynamicList.module");
const GetBankAccountSummary_1 = require("./queries/GetBankAccountSummary");
const MutateBaseCurrencyAccounts_subscriber_1 = require("../Accounts/susbcribers/MutateBaseCurrencyAccounts.subscriber");
const MutateBaseCurrencyAccounts_1 = require("../Accounts/MutateBaseCurrencyAccounts");
let BankAccountsModule = class BankAccountsModule {
};
exports.BankAccountsModule = BankAccountsModule;
exports.BankAccountsModule = BankAccountsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            BankingPlaid_module_1.BankingPlaidModule,
            Plaid_module_1.PlaidModule,
            BankRules_module_1.BankRulesModule,
            BankingTransactionsRegonize_module_1.BankingTransactionsRegonizeModule,
            BankingTransactions_module_1.BankingTransactionsModule,
            DynamicList_module_1.DynamicListModule,
        ],
        providers: [
            DisconnectBankAccount_service_1.DisconnectBankAccountService,
            RefreshBankAccount_service_1.RefreshBankAccountService,
            ResumeBankAccountFeeds_service_1.ResumeBankAccountFeedsService,
            PauseBankAccountFeeds_service_1.PauseBankAccountFeeds,
            DeleteUncategorizedTransactionsOnAccountDeleting_1.DeleteUncategorizedTransactionsOnAccountDeleting,
            DisconnectPlaidItemOnAccountDeleted_1.DisconnectPlaidItemOnAccountDeleted,
            BankAccountsApplication_service_1.BankAccountsApplication,
            GetBankAccounts_1.GetBankAccountsService,
            GetBankAccountSummary_1.GetBankAccountSummary,
            MutateBaseCurrencyAccounts_1.MutateBaseCurrencyAccounts,
            MutateBaseCurrencyAccounts_subscriber_1.MutateBaseCurrencyAccountsSubscriber,
        ],
        exports: [BankAccountsApplication_service_1.BankAccountsApplication],
        controllers: [BankAccounts_controller_1.BankAccountsController],
    })
], BankAccountsModule);
//# sourceMappingURL=BankAccounts.module.js.map