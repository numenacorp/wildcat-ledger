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
exports.AccountsController = void 0;
const common_1 = require("@nestjs/common");
const AccountsApplication_service_1 = require("./AccountsApplication.service");
const CreateAccount_dto_1 = require("./CreateAccount.dto");
const EditAccount_dto_1 = require("./EditAccount.dto");
const swagger_1 = require("@nestjs/swagger");
const AccountResponse_dto_1 = require("./dtos/AccountResponse.dto");
const AccountTypeResponse_dto_1 = require("./dtos/AccountTypeResponse.dto");
const GetAccountTransactionResponse_dto_1 = require("./dtos/GetAccountTransactionResponse.dto");
const GetAccountTransactionsQuery_dto_1 = require("./dtos/GetAccountTransactionsQuery.dto");
const GetAccountsQuery_dto_1 = require("./dtos/GetAccountsQuery.dto");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const BulkDelete_dto_1 = require("../../common/dtos/BulkDelete.dto");
const BulkActivateAccounts_dto_1 = require("./dtos/BulkActivateAccounts.dto");
const RequirePermission_decorator_1 = require("../Roles/RequirePermission.decorator");
const Permission_guard_1 = require("../Roles/Permission.guard");
const Authorization_guard_1 = require("../Roles/Authorization.guard");
const Roles_types_1 = require("../Roles/Roles.types");
const Accounts_types_1 = require("./Accounts.types");
const RequireSubscriptionFeature_decorator_1 = require("../Subscription/decorators/RequireSubscriptionFeature.decorator");
const SubscriptionFeatures_1 = require("../Subscription/SubscriptionFeatures");
let AccountsController = class AccountsController {
    constructor(accountsApplication) {
        this.accountsApplication = accountsApplication;
    }
    async validateBulkDeleteAccounts(bulkDeleteDto) {
        return this.accountsApplication.validateBulkDeleteAccounts(bulkDeleteDto.ids);
    }
    async bulkDeleteAccounts(bulkDeleteDto) {
        return this.accountsApplication.bulkDeleteAccounts(bulkDeleteDto.ids, {
            skipUndeletable: bulkDeleteDto.skipUndeletable ?? false,
        });
    }
    async bulkActivateAccounts(dto) {
        return this.accountsApplication.bulkActivateAccounts(dto.ids);
    }
    async bulkInactivateAccounts(dto) {
        return this.accountsApplication.bulkInactivateAccounts(dto.ids);
    }
    async createAccount(accountDTO) {
        return this.accountsApplication.createAccount(accountDTO);
    }
    async editAccount(id, accountDTO) {
        return this.accountsApplication.editAccount(id, accountDTO);
    }
    async deleteAccount(id) {
        return this.accountsApplication.deleteAccount(id);
    }
    async activateAccount(id) {
        return this.accountsApplication.activateAccount(id);
    }
    async inactivateAccount(id) {
        return this.accountsApplication.inactivateAccount(id);
    }
    async getAccountTypes() {
        return this.accountsApplication.getAccountTypes();
    }
    async getAccountTransactions(filter) {
        return this.accountsApplication.getAccountsTransactions(filter);
    }
    async getAccount(id) {
        return this.accountsApplication.getAccount(id);
    }
    async getAccounts(filter) {
        return this.accountsApplication.getAccounts(filter);
    }
};
exports.AccountsController = AccountsController;
__decorate([
    (0, common_1.Post)('validate-bulk-delete'),
    (0, common_1.HttpCode)(200),
    (0, RequirePermission_decorator_1.RequirePermission)(Accounts_types_1.AccountAction.DELETE, Roles_types_1.AbilitySubject.Account),
    (0, swagger_1.ApiOperation)({
        summary: 'Validates which accounts can be deleted and returns counts of deletable and non-deletable accounts.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Validation completed. Returns counts and IDs of deletable and non-deletable accounts.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(BulkDelete_dto_1.ValidateBulkDeleteResponseDto),
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkDelete_dto_1.BulkDeleteDto]),
    __metadata("design:returntype", Promise)
], AccountsController.prototype, "validateBulkDeleteAccounts", null);
__decorate([
    (0, common_1.Post)('bulk-delete'),
    (0, common_1.HttpCode)(200),
    (0, RequirePermission_decorator_1.RequirePermission)(Accounts_types_1.AccountAction.DELETE, Roles_types_1.AbilitySubject.Account),
    (0, swagger_1.ApiOperation)({ summary: 'Deletes multiple accounts in bulk.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The accounts have been successfully deleted.',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkDelete_dto_1.BulkDeleteDto]),
    __metadata("design:returntype", Promise)
], AccountsController.prototype, "bulkDeleteAccounts", null);
__decorate([
    (0, common_1.Post)('bulk-activate'),
    (0, common_1.HttpCode)(200),
    (0, RequirePermission_decorator_1.RequirePermission)(Accounts_types_1.AccountAction.EDIT, Roles_types_1.AbilitySubject.Account),
    (0, swagger_1.ApiOperation)({ summary: 'Activates multiple accounts in bulk.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The accounts have been successfully activated.',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkActivateAccounts_dto_1.BulkActivateAccountsDto]),
    __metadata("design:returntype", Promise)
], AccountsController.prototype, "bulkActivateAccounts", null);
__decorate([
    (0, common_1.Post)('bulk-inactivate'),
    (0, common_1.HttpCode)(200),
    (0, RequirePermission_decorator_1.RequirePermission)(Accounts_types_1.AccountAction.EDIT, Roles_types_1.AbilitySubject.Account),
    (0, swagger_1.ApiOperation)({ summary: 'Inactivates multiple accounts in bulk.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The accounts have been successfully inactivated.',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkActivateAccounts_dto_1.BulkActivateAccountsDto]),
    __metadata("design:returntype", Promise)
], AccountsController.prototype, "bulkInactivateAccounts", null);
__decorate([
    (0, common_1.Post)(),
    (0, RequirePermission_decorator_1.RequirePermission)(Accounts_types_1.AccountAction.CREATE, Roles_types_1.AbilitySubject.Account),
    (0, swagger_1.ApiOperation)({ summary: 'Create an account' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The account has been successfully created.',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateAccount_dto_1.CreateAccountDTO]),
    __metadata("design:returntype", Promise)
], AccountsController.prototype, "createAccount", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(Accounts_types_1.AccountAction.EDIT, Roles_types_1.AbilitySubject.Account),
    (0, swagger_1.ApiOperation)({ summary: 'Edit the given account.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The account has been successfully updated.',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The account not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The account id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, EditAccount_dto_1.EditAccountDTO]),
    __metadata("design:returntype", Promise)
], AccountsController.prototype, "editAccount", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(Accounts_types_1.AccountAction.DELETE, Roles_types_1.AbilitySubject.Account),
    (0, swagger_1.ApiOperation)({ summary: 'Delete the given account.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The account has been successfully deleted.',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The account not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The account id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], AccountsController.prototype, "deleteAccount", null);
__decorate([
    (0, common_1.Post)(':id/activate'),
    (0, common_1.HttpCode)(200),
    (0, RequirePermission_decorator_1.RequirePermission)(Accounts_types_1.AccountAction.EDIT, Roles_types_1.AbilitySubject.Account),
    (0, swagger_1.ApiOperation)({ summary: 'Activate the given account.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The account has been successfully activated.',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The account not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The account id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], AccountsController.prototype, "activateAccount", null);
__decorate([
    (0, common_1.Post)(':id/inactivate'),
    (0, common_1.HttpCode)(200),
    (0, RequirePermission_decorator_1.RequirePermission)(Accounts_types_1.AccountAction.EDIT, Roles_types_1.AbilitySubject.Account),
    (0, swagger_1.ApiOperation)({ summary: 'Inactivate the given account.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The account has been successfully inactivated.',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The account not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The account id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], AccountsController.prototype, "inactivateAccount", null);
__decorate([
    (0, common_1.Get)('types'),
    (0, RequirePermission_decorator_1.RequirePermission)(Accounts_types_1.AccountAction.VIEW, Roles_types_1.AbilitySubject.Account),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the account types.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The account types have been successfully retrieved.',
        schema: {
            type: 'array',
            items: {
                $ref: (0, swagger_1.getSchemaPath)(AccountTypeResponse_dto_1.AccountTypeResponseDto),
            },
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AccountsController.prototype, "getAccountTypes", null);
__decorate([
    (0, common_1.Get)('transactions'),
    (0, RequirePermission_decorator_1.RequirePermission)(Accounts_types_1.AccountAction.VIEW, Roles_types_1.AbilitySubject.Account),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the account transactions.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The account transactions have been successfully retrieved.',
        schema: {
            type: 'array',
            items: {
                $ref: (0, swagger_1.getSchemaPath)(GetAccountTransactionResponse_dto_1.GetAccountTransactionResponseDto),
            },
        },
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [GetAccountTransactionsQuery_dto_1.GetAccountTransactionsQueryDto]),
    __metadata("design:returntype", Promise)
], AccountsController.prototype, "getAccountTransactions", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(Accounts_types_1.AccountAction.VIEW, Roles_types_1.AbilitySubject.Account),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the account details.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The account details have been successfully retrieved.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(AccountResponse_dto_1.AccountResponseDto) },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The account not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The account id',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], AccountsController.prototype, "getAccount", null);
__decorate([
    (0, common_1.Get)(),
    (0, RequirePermission_decorator_1.RequirePermission)(Accounts_types_1.AccountAction.VIEW, Roles_types_1.AbilitySubject.Account),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the accounts.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The accounts have been successfully retrieved.',
        schema: {
            type: 'array',
            items: { $ref: (0, swagger_1.getSchemaPath)(AccountResponse_dto_1.AccountResponseDto) },
        },
    }),
    (0, swagger_1.ApiQuery)({
        name: 'onlyInactive',
        required: false,
        type: Boolean,
        description: 'Filter to show only inactive accounts',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'structure',
        required: false,
        type: String,
        description: 'Structure type for the accounts list',
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [GetAccountsQuery_dto_1.GetAccountsQueryDto]),
    __metadata("design:returntype", Promise)
], AccountsController.prototype, "getAccounts", null);
exports.AccountsController = AccountsController = __decorate([
    (0, common_1.Controller)('accounts'),
    (0, swagger_1.ApiTags)('Accounts'),
    (0, RequireSubscriptionFeature_decorator_1.RequireSubscriptionFeature)(SubscriptionFeatures_1.SubscriptionFeature.Accounts),
    (0, swagger_1.ApiExtraModels)(AccountResponse_dto_1.AccountResponseDto),
    (0, swagger_1.ApiExtraModels)(AccountTypeResponse_dto_1.AccountTypeResponseDto),
    (0, swagger_1.ApiExtraModels)(GetAccountTransactionResponse_dto_1.GetAccountTransactionResponseDto),
    (0, swagger_1.ApiExtraModels)(BulkDelete_dto_1.ValidateBulkDeleteResponseDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [AccountsApplication_service_1.AccountsApplication])
], AccountsController);
//# sourceMappingURL=Accounts.controller.js.map