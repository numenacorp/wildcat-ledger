"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RefreshBankAccountService = void 0;
const plaid_1 = require("plaid");
const common_1 = require("@nestjs/common");
const Account_model_1 = require("../../Accounts/models/Account.model");
const ServiceError_1 = require("../../Items/ServiceError");
const Plaid_module_1 = require("../../Plaid/Plaid.module");
const BankAccounts_types_1 = require("../types/BankAccounts.types");
let RefreshBankAccountService = class RefreshBankAccountService {
    constructor(plaidClient, accountModel) {
        this.plaidClient = plaidClient;
        this.accountModel = accountModel;
    }
    async refreshBankAccount(bankAccountId) {
        const bankAccount = await this.accountModel()
            .query()
            .findById(bankAccountId)
            .withGraphFetched('plaidItem')
            .throwIfNotFound();
        if (!bankAccount.plaidItem) {
            throw new ServiceError_1.ServiceError(BankAccounts_types_1.ERRORS.BANK_ACCOUNT_NOT_CONNECTED);
        }
        await this.plaidClient.transactionsRefresh({
            access_token: bankAccount.plaidItem.plaidAccessToken,
        });
    }
};
exports.RefreshBankAccountService = RefreshBankAccountService;
exports.RefreshBankAccountService = RefreshBankAccountService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Plaid_module_1.PLAID_CLIENT)),
    __param(1, (0, common_1.Inject)(Account_model_1.Account.name)),
    __metadata("design:paramtypes", [plaid_1.PlaidApi, Function])
], RefreshBankAccountService);
//# sourceMappingURL=RefreshBankAccount.service.js.map