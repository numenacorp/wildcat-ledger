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
exports.CreateAccountService = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const event_emitter_1 = require("@nestjs/event-emitter");
const CommandAccountValidators_service_1 = require("./CommandAccountValidators.service");
const Account_model_1 = require("./models/Account.model");
const UnitOfWork_service_1 = require("../Tenancy/TenancyDB/UnitOfWork.service");
const TenancyContext_service_1 = require("../Tenancy/TenancyContext.service");
const events_1 = require("../../common/events/events");
const AccountsSettings_service_1 = require("./AccountsSettings.service");
let CreateAccountService = class CreateAccountService {
    constructor(accountModel, eventEmitter, uow, validator, tenancyContext, accountsSettings) {
        this.accountModel = accountModel;
        this.eventEmitter = eventEmitter;
        this.uow = uow;
        this.validator = validator;
        this.tenancyContext = tenancyContext;
        this.accountsSettings = accountsSettings;
        this.authorize = async (accountDTO, baseCurrency, params) => {
            const { accountCodeRequired, accountCodeUnique } = await this.accountsSettings.getAccountsSettings();
            if (accountCodeRequired && !params?.ignoreAccountCode) {
                this.validator.validateAccountCodeRequiredOrThrow(accountDTO.code);
            }
            if (accountCodeUnique && accountDTO.code?.trim()) {
                await this.validator.isAccountCodeUniqueOrThrowError(accountDTO.code);
            }
            if (!params.ignoreUniqueName) {
                await this.validator.validateAccountNameUniquiness(accountDTO.name);
            }
            this.validator.getAccountTypeOrThrowError(accountDTO.accountType);
            if (accountDTO.parentAccountId) {
                const parentAccount = await this.validator.getParentAccountOrThrowError(accountDTO.parentAccountId);
                this.validator.throwErrorIfParentHasDiffType(accountDTO, parentAccount);
                accountDTO.active = parentAccount.active;
                this.validator.validateCurrentSameParentAccount(accountDTO, parentAccount, baseCurrency);
                await this.validator.validateMaxParentAccountDepthLevels(accountDTO.parentAccountId);
            }
            this.validator.validateAccountTypeSupportCurrency(accountDTO, baseCurrency);
        };
        this.transformDTOToModel = (createAccountDTO, baseCurrency) => {
            return {
                ...createAccountDTO,
                slug: (0, lodash_1.kebabCase)(createAccountDTO.name),
                currencyCode: createAccountDTO.currencyCode || baseCurrency,
                isSyncingOwner: Boolean(createAccountDTO.plaidAccountId || createAccountDTO.plaidItemId),
            };
        };
        this.createAccount = async (accountDTO, trx, params = { ignoreUniqueName: false }) => {
            const tenant = await this.tenancyContext.getTenant(true);
            await this.authorize(accountDTO, tenant.metadata.baseCurrency, params);
            const accountInputModel = this.transformDTOToModel(accountDTO, tenant.metadata.baseCurrency);
            return this.uow.withTransaction(async (trx) => {
                await this.eventEmitter.emitAsync(events_1.events.accounts.onCreating, {
                    accountDTO,
                    trx,
                });
                const account = await this.accountModel()
                    .query()
                    .insert({
                    ...accountInputModel,
                });
                await this.eventEmitter.emitAsync(events_1.events.accounts.onCreated, {
                    account,
                    accountId: account.id,
                    trx,
                });
                return account;
            }, trx);
        };
    }
};
exports.CreateAccountService = CreateAccountService;
exports.CreateAccountService = CreateAccountService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Account_model_1.Account.name)),
    __metadata("design:paramtypes", [Function, event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork,
        CommandAccountValidators_service_1.CommandAccountValidators,
        TenancyContext_service_1.TenancyContext,
        AccountsSettings_service_1.AccountsSettingsService])
], CreateAccountService);
//# sourceMappingURL=CreateAccount.service.js.map