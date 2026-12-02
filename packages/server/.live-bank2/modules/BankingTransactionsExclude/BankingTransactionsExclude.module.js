"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankingTransactionsExcludeModule = void 0;
const common_1 = require("@nestjs/common");
const ExcludeBankTransactionsApplication_1 = require("./ExcludeBankTransactionsApplication");
const ExcludeBankTransaction_service_1 = require("./commands/ExcludeBankTransaction.service");
const UnexcludeBankTransaction_service_1 = require("./commands/UnexcludeBankTransaction.service");
const GetExcludedBankTransactions_1 = require("./queries/GetExcludedBankTransactions");
const ExcludeBankTransactions_service_1 = require("./commands/ExcludeBankTransactions.service");
const UnexcludeBankTransactions_service_1 = require("./commands/UnexcludeBankTransactions.service");
const DecrementUncategorizedTransactionOnExclude_1 = require("./subscribers/DecrementUncategorizedTransactionOnExclude");
const BankingTransactionsExclude_controller_1 = require("./BankingTransactionsExclude.controller");
const BankingTransactions_module_1 = require("../BankingTransactions/BankingTransactions.module");
let BankingTransactionsExcludeModule = class BankingTransactionsExcludeModule {
};
exports.BankingTransactionsExcludeModule = BankingTransactionsExcludeModule;
exports.BankingTransactionsExcludeModule = BankingTransactionsExcludeModule = __decorate([
    (0, common_1.Module)({
        imports: [(0, common_1.forwardRef)(() => BankingTransactions_module_1.BankingTransactionsModule)],
        providers: [
            ExcludeBankTransactionsApplication_1.ExcludeBankTransactionsApplication,
            ExcludeBankTransaction_service_1.ExcludeBankTransactionService,
            UnexcludeBankTransaction_service_1.UnexcludeBankTransactionService,
            GetExcludedBankTransactions_1.GetExcludedBankTransactionsService,
            ExcludeBankTransactions_service_1.ExcludeBankTransactionsService,
            UnexcludeBankTransactions_service_1.UnexcludeBankTransactionsService,
            DecrementUncategorizedTransactionOnExclude_1.DecrementUncategorizedTransactionOnExclude,
        ],
        controllers: [BankingTransactionsExclude_controller_1.BankingTransactionsExcludeController],
    })
], BankingTransactionsExcludeModule);
//# sourceMappingURL=BankingTransactionsExclude.module.js.map