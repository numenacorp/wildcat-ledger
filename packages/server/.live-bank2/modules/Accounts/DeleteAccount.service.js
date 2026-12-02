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
exports.DeleteAccount = void 0;
const common_1 = require("@nestjs/common");
const CommandAccountValidators_service_1 = require("./CommandAccountValidators.service");
const Account_model_1 = require("./models/Account.model");
const event_emitter_1 = require("@nestjs/event-emitter");
const UnitOfWork_service_1 = require("../Tenancy/TenancyDB/UnitOfWork.service");
const events_1 = require("../../common/events/events");
const constants_1 = require("./constants");
let DeleteAccount = class DeleteAccount {
    constructor(accountModel, eventEmitter, uow, validator) {
        this.accountModel = accountModel;
        this.eventEmitter = eventEmitter;
        this.uow = uow;
        this.validator = validator;
        this.authorize = async (accountId, oldAccount) => {
            this.validator.throwErrorIfAccountPredefined(oldAccount);
        };
        this.deleteAccount = async (accountId, trx) => {
            const oldAccount = await this.accountModel()
                .query()
                .findById(accountId)
                .throwIfNotFound();
            await this.authorize(accountId, oldAccount);
            return this.uow.withTransaction(async (trx) => {
                await this.eventEmitter.emitAsync(events_1.events.accounts.onDelete, {
                    trx,
                    oldAccount,
                });
                await this.unassociateChildrenAccountsFromParent(accountId, trx);
                await this.accountModel()
                    .query(trx)
                    .findById(accountId)
                    .deleteIfNoRelations({
                    type: constants_1.ERRORS.ACCOUNT_HAS_ASSOCIATED_TRANSACTIONS,
                });
                await this.eventEmitter.emitAsync(events_1.events.accounts.onDeleted, {
                    accountId,
                    oldAccount,
                    trx,
                });
            }, trx);
        };
    }
    async unassociateChildrenAccountsFromParent(parentAccountId, trx) {
        const accountsIds = Array.isArray(parentAccountId)
            ? parentAccountId
            : [parentAccountId];
        await this.accountModel()
            .query(trx)
            .whereIn('parent_account_id', accountsIds)
            .patch({ parentAccountId: null });
    }
};
exports.DeleteAccount = DeleteAccount;
exports.DeleteAccount = DeleteAccount = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Account_model_1.Account.name)),
    __metadata("design:paramtypes", [Function, event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork,
        CommandAccountValidators_service_1.CommandAccountValidators])
], DeleteAccount);
//# sourceMappingURL=DeleteAccount.service.js.map