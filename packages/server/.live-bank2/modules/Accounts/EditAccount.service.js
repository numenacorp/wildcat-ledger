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
exports.EditAccount = void 0;
const common_1 = require("@nestjs/common");
const CommandAccountValidators_service_1 = require("./CommandAccountValidators.service");
const Account_model_1 = require("./models/Account.model");
const event_emitter_1 = require("@nestjs/event-emitter");
const UnitOfWork_service_1 = require("../Tenancy/TenancyDB/UnitOfWork.service");
const events_1 = require("../../common/events/events");
const AccountsSettings_service_1 = require("./AccountsSettings.service");
let EditAccount = class EditAccount {
    constructor(eventEmitter, uow, validator, accountModel, accountsSettings) {
        this.eventEmitter = eventEmitter;
        this.uow = uow;
        this.validator = validator;
        this.accountModel = accountModel;
        this.accountsSettings = accountsSettings;
        this.authorize = async (accountId, accountDTO, oldAccount) => {
            const { accountCodeRequired, accountCodeUnique } = await this.accountsSettings.getAccountsSettings();
            if (accountCodeRequired) {
                this.validator.validateAccountCodeRequiredOrThrow(accountDTO.code);
            }
            if (accountCodeUnique &&
                accountDTO.code?.trim() &&
                accountDTO.code !== oldAccount.code) {
                await this.validator.isAccountCodeUniqueOrThrowError(accountDTO.code, oldAccount.id);
            }
            await this.validator.validateAccountNameUniquiness(accountDTO.name, accountId);
            await this.validator.isAccountTypeChangedOrThrowError(oldAccount, accountDTO);
            if (accountDTO.parentAccountId) {
                const parentAccount = await this.validator.getParentAccountOrThrowError(accountDTO.parentAccountId, oldAccount.id);
                this.validator.throwErrorIfParentHasDiffType(accountDTO, parentAccount);
            }
        };
    }
    async editAccount(accountId, accountDTO) {
        const oldAccount = await this.accountModel()
            .query()
            .findById(accountId)
            .throwIfNotFound();
        await this.authorize(accountId, accountDTO, oldAccount);
        return this.uow.withTransaction(async (trx) => {
            await this.eventEmitter.emitAsync(events_1.events.accounts.onEditing, {
                oldAccount,
                accountDTO,
            });
            const account = await this.accountModel()
                .query(trx)
                .updateAndFetchById(accountId, { ...accountDTO });
            return account;
        });
    }
};
exports.EditAccount = EditAccount;
exports.EditAccount = EditAccount = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(Account_model_1.Account.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork,
        CommandAccountValidators_service_1.CommandAccountValidators, Function, AccountsSettings_service_1.AccountsSettingsService])
], EditAccount);
//# sourceMappingURL=EditAccount.service.js.map