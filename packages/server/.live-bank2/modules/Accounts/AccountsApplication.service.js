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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AccountsApplication = void 0;
const common_1 = require("@nestjs/common");
const CreateAccount_service_1 = require("./CreateAccount.service");
const DeleteAccount_service_1 = require("./DeleteAccount.service");
const EditAccount_service_1 = require("./EditAccount.service");
const GetAccount_service_1 = require("./GetAccount.service");
const ActivateAccount_service_1 = require("./ActivateAccount.service");
const GetAccountTypes_service_1 = require("./GetAccountTypes.service");
const GetAccountTransactions_service_1 = require("./GetAccountTransactions.service");
const GetAccounts_service_1 = require("./GetAccounts.service");
const BulkActivateAccounts_service_1 = require("./BulkActivateAccounts.service");
const BulkDeleteAccounts_service_1 = require("./BulkDeleteAccounts.service");
const ValidateBulkDeleteAccounts_service_1 = require("./ValidateBulkDeleteAccounts.service");
let AccountsApplication = class AccountsApplication {
    constructor(createAccountService, editAccountService, deleteAccountService, activateAccountService, getAccountTypesService, getAccountService, getAccountTransactionsService, getAccountsService, bulkDeleteAccountsService, bulkActivateAccountsService, validateBulkDeleteAccountsService) {
        this.createAccountService = createAccountService;
        this.editAccountService = editAccountService;
        this.deleteAccountService = deleteAccountService;
        this.activateAccountService = activateAccountService;
        this.getAccountTypesService = getAccountTypesService;
        this.getAccountService = getAccountService;
        this.getAccountTransactionsService = getAccountTransactionsService;
        this.getAccountsService = getAccountsService;
        this.bulkDeleteAccountsService = bulkDeleteAccountsService;
        this.bulkActivateAccountsService = bulkActivateAccountsService;
        this.validateBulkDeleteAccountsService = validateBulkDeleteAccountsService;
        this.createAccount = (accountDTO, trx) => {
            return this.createAccountService.createAccount(accountDTO, trx);
        };
        this.deleteAccount = (accountId) => {
            return this.deleteAccountService.deleteAccount(accountId);
        };
        this.editAccount = (accountId, accountDTO) => {
            return this.editAccountService.editAccount(accountId, accountDTO);
        };
        this.activateAccount = (accountId) => {
            return this.activateAccountService.activateAccount(accountId, true);
        };
        this.inactivateAccount = (accountId) => {
            return this.activateAccountService.activateAccount(accountId, false);
        };
        this.getAccount = (accountId) => {
            return this.getAccountService.getAccount(accountId);
        };
        this.getAccountTypes = () => {
            return this.getAccountTypesService.getAccountsTypes();
        };
        this.getAccounts = (filterDTO) => {
            return this.getAccountsService.getAccountsList(filterDTO);
        };
        this.getAccountsTransactions = (filter) => {
            return this.getAccountTransactionsService.getAccountsTransactions(filter);
        };
        this.bulkActivateAccounts = (accountIds) => {
            return this.bulkActivateAccountsService.bulkActivateAccounts(accountIds, true);
        };
        this.bulkInactivateAccounts = (accountIds) => {
            return this.bulkActivateAccountsService.bulkActivateAccounts(accountIds, false);
        };
        this.validateBulkDeleteAccounts = (accountIds) => {
            return this.validateBulkDeleteAccountsService.validateBulkDeleteAccounts(accountIds);
        };
        this.bulkDeleteAccounts = (accountIds, options) => {
            return this.bulkDeleteAccountsService.bulkDeleteAccounts(accountIds, options);
        };
    }
};
exports.AccountsApplication = AccountsApplication;
exports.AccountsApplication = AccountsApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreateAccount_service_1.CreateAccountService,
        EditAccount_service_1.EditAccount,
        DeleteAccount_service_1.DeleteAccount,
        ActivateAccount_service_1.ActivateAccount,
        GetAccountTypes_service_1.GetAccountTypesService,
        GetAccount_service_1.GetAccount,
        GetAccountTransactions_service_1.GetAccountTransactionsService,
        GetAccounts_service_1.GetAccountsService,
        BulkDeleteAccounts_service_1.BulkDeleteAccountsService,
        BulkActivateAccounts_service_1.BulkActivateAccountsService,
        ValidateBulkDeleteAccounts_service_1.ValidateBulkDeleteAccountsService])
], AccountsApplication);
//# sourceMappingURL=AccountsApplication.service.js.map