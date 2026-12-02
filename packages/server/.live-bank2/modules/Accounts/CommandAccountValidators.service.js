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
exports.CommandAccountValidators = void 0;
const common_1 = require("@nestjs/common");
const ServiceError_1 = require("../Items/ServiceError");
const constants_1 = require("./constants");
const Account_model_1 = require("./models/Account.model");
const Account_repository_1 = require("./repositories/Account.repository");
const AccountType_utils_1 = require("./utils/AccountType.utils");
let CommandAccountValidators = class CommandAccountValidators {
    constructor(accountModel, accountRepository) {
        this.accountModel = accountModel;
        this.accountRepository = accountRepository;
        this.validateAccountTypeSupportCurrency = (accountDTO, baseCurrency) => {
            if (accountDTO.currencyCode === baseCurrency || !accountDTO.currencyCode) {
                return;
            }
            const meta = AccountType_utils_1.AccountTypesUtils.getType(accountDTO.accountType);
            if (!meta?.multiCurrency) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.ACCOUNT_TYPE_NOT_SUPPORTS_MULTI_CURRENCY);
            }
        };
        this.validateCurrentSameParentAccount = (accountDTO, parentAccount, baseCurrency) => {
            if (!accountDTO.currencyCode &&
                parentAccount.currencyCode !== baseCurrency) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.ACCOUNT_CURRENCY_NOT_SAME_PARENT_ACCOUNT);
            }
            if (accountDTO.currencyCode &&
                parentAccount.currencyCode !== accountDTO.currencyCode) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.ACCOUNT_CURRENCY_NOT_SAME_PARENT_ACCOUNT);
            }
        };
    }
    throwErrorIfAccountPredefined(account) {
        if (account.predefined) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.ACCOUNT_PREDEFINED);
        }
    }
    async isAccountTypeChangedOrThrowError(oldAccount, newAccount) {
        if (oldAccount.accountType !== newAccount.accountType) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.ACCOUNT_TYPE_NOT_ALLOWED_TO_CHANGE);
        }
    }
    getAccountTypeOrThrowError(accountTypeKey) {
        const accountType = AccountType_utils_1.AccountTypesUtils.getType(accountTypeKey);
        if (!accountType) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.ACCOUNT_TYPE_NOT_FOUND);
        }
        return accountType;
    }
    async getParentAccountOrThrowError(accountId, notAccountId) {
        const parentAccount = await this.accountModel()
            .query()
            .findById(accountId)
            .onBuild((query) => {
            if (notAccountId) {
                query.whereNot('id', notAccountId);
            }
        });
        if (!parentAccount) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.PARENT_ACCOUNT_NOT_FOUND);
        }
        return parentAccount;
    }
    async isAccountCodeUniqueOrThrowError(accountCode, notAccountId) {
        const account = await this.accountModel()
            .query()
            .where('code', accountCode)
            .onBuild((query) => {
            if (notAccountId) {
                query.whereNot('id', notAccountId);
            }
        });
        if (account.length > 0) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.ACCOUNT_CODE_NOT_UNIQUE, 'Account code is not unique.');
        }
    }
    validateAccountCodeRequiredOrThrow(code) {
        const trimmed = typeof code === 'string' ? code.trim() : '';
        if (!trimmed) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.ACCOUNT_CODE_REQUIRED, 'Account code is required.');
        }
    }
    async validateAccountNameUniquiness(accountName, notAccountId) {
        const foundAccount = await this.accountModel()
            .query()
            .findOne('name', accountName)
            .onBuild((query) => {
            if (notAccountId) {
                query.whereNot('id', notAccountId);
            }
        });
        if (foundAccount) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.ACCOUNT_NAME_NOT_UNIQUE, 'Account name is not unique.');
        }
    }
    throwErrorIfParentHasDiffType(accountDTO, parentAccount) {
        if (accountDTO.accountType !== parentAccount.accountType) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.PARENT_ACCOUNT_HAS_DIFFERENT_TYPE);
        }
    }
    async getAccountOrThrowError(accountId) {
        const account = await this.accountRepository.findOneById(accountId);
        if (!account) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.ACCOUNT_NOT_FOUND);
        }
        return account;
    }
    async validateMaxParentAccountDepthLevels(parentAccountId) {
        const accountsGraph = await this.accountRepository.getDependencyGraph();
        const parentDependantsIds = accountsGraph.dependantsOf(parentAccountId);
        if (parentDependantsIds.length >= constants_1.MAX_ACCOUNTS_CHART_DEPTH) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.PARENT_ACCOUNT_EXCEEDED_THE_DEPTH_LEVEL);
        }
    }
};
exports.CommandAccountValidators = CommandAccountValidators;
exports.CommandAccountValidators = CommandAccountValidators = __decorate([
    (0, common_1.Injectable)({ scope: common_1.Scope.REQUEST }),
    __param(0, (0, common_1.Inject)(Account_model_1.Account.name)),
    __metadata("design:paramtypes", [Function, Account_repository_1.AccountRepository])
], CommandAccountValidators);
//# sourceMappingURL=CommandAccountValidators.service.js.map