"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AccountsModule = void 0;
const common_1 = require("@nestjs/common");
const TenancyDB_module_1 = require("../Tenancy/TenancyDB/TenancyDB.module");
const Accounts_controller_1 = require("./Accounts.controller");
const AccountsApplication_service_1 = require("./AccountsApplication.service");
const CreateAccount_service_1 = require("./CreateAccount.service");
const Tenancy_module_1 = require("../Tenancy/Tenancy.module");
const CommandAccountValidators_service_1 = require("./CommandAccountValidators.service");
const Account_repository_1 = require("./repositories/Account.repository");
const EditAccount_service_1 = require("./EditAccount.service");
const DeleteAccount_service_1 = require("./DeleteAccount.service");
const GetAccount_service_1 = require("./GetAccount.service");
const ActivateAccount_service_1 = require("./ActivateAccount.service");
const GetAccountTypes_service_1 = require("./GetAccountTypes.service");
const GetAccountTransactions_service_1 = require("./GetAccountTransactions.service");
const Tenancy_module_2 = require("../Tenancy/TenancyModels/Tenancy.module");
const BankAccount_1 = require("../BankingTransactions/models/BankAccount");
const GetAccounts_service_1 = require("./GetAccounts.service");
const DynamicList_module_1 = require("../DynamicListing/DynamicList.module");
const AccountsExportable_service_1 = require("./AccountsExportable.service");
const AccountsImportable_service_1 = require("./AccountsImportable.service");
const BulkActivateAccounts_service_1 = require("./BulkActivateAccounts.service");
const BulkDeleteAccounts_service_1 = require("./BulkDeleteAccounts.service");
const ValidateBulkDeleteAccounts_service_1 = require("./ValidateBulkDeleteAccounts.service");
const AccountsSettings_service_1 = require("./AccountsSettings.service");
const models = [(0, Tenancy_module_2.RegisterTenancyModel)(BankAccount_1.BankAccount)];
let AccountsModule = class AccountsModule {
};
exports.AccountsModule = AccountsModule;
exports.AccountsModule = AccountsModule = __decorate([
    (0, common_1.Module)({
        imports: [Tenancy_module_1.TenancyModule, TenancyDB_module_1.TenancyDatabaseModule, DynamicList_module_1.DynamicListModule, ...models],
        controllers: [Accounts_controller_1.AccountsController],
        providers: [
            AccountsApplication_service_1.AccountsApplication,
            AccountsSettings_service_1.AccountsSettingsService,
            CreateAccount_service_1.CreateAccountService,
            CommandAccountValidators_service_1.CommandAccountValidators,
            Account_repository_1.AccountRepository,
            EditAccount_service_1.EditAccount,
            DeleteAccount_service_1.DeleteAccount,
            GetAccount_service_1.GetAccount,
            ActivateAccount_service_1.ActivateAccount,
            GetAccountTypes_service_1.GetAccountTypesService,
            GetAccountTransactions_service_1.GetAccountTransactionsService,
            GetAccounts_service_1.GetAccountsService,
            AccountsExportable_service_1.AccountsExportable,
            AccountsImportable_service_1.AccountsImportable,
            BulkDeleteAccounts_service_1.BulkDeleteAccountsService,
            BulkActivateAccounts_service_1.BulkActivateAccountsService,
            ValidateBulkDeleteAccounts_service_1.ValidateBulkDeleteAccountsService,
        ],
        exports: [
            Account_repository_1.AccountRepository,
            CreateAccount_service_1.CreateAccountService,
            AccountsSettings_service_1.AccountsSettingsService,
            ...models,
            AccountsExportable_service_1.AccountsExportable,
            AccountsImportable_service_1.AccountsImportable,
        ],
    })
], AccountsModule);
//# sourceMappingURL=Accounts.module.js.map