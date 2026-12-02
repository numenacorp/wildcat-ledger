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
exports.PauseBankAccountFeeds = void 0;
const common_1 = require("@nestjs/common");
const BankAccounts_types_1 = require("../types/BankAccounts.types");
const ServiceError_1 = require("../../Items/ServiceError");
const Account_model_1 = require("../../Accounts/models/Account.model");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const PlaidItem_1 = require("../../BankingPlaid/models/PlaidItem");
let PauseBankAccountFeeds = class PauseBankAccountFeeds {
    constructor(accountModel, plaidItemModel, uow) {
        this.accountModel = accountModel;
        this.plaidItemModel = plaidItemModel;
        this.uow = uow;
    }
    async pauseBankAccountFeeds(bankAccountId) {
        const oldAccount = await this.accountModel()
            .query()
            .findById(bankAccountId)
            .withGraphFetched('plaidItem')
            .throwIfNotFound();
        if (!oldAccount.plaidItem) {
            throw new ServiceError_1.ServiceError(BankAccounts_types_1.ERRORS.BANK_ACCOUNT_NOT_CONNECTED);
        }
        if (oldAccount.plaidItem.isPaused) {
            throw new ServiceError_1.ServiceError(BankAccounts_types_1.ERRORS.BANK_ACCOUNT_FEEDS_ALREADY_PAUSED);
        }
        return this.uow.withTransaction(async (trx) => {
            await this.plaidItemModel()
                .query(trx)
                .findById(oldAccount.plaidItem.id)
                .patch({
                pausedAt: new Date(),
            });
        });
    }
};
exports.PauseBankAccountFeeds = PauseBankAccountFeeds;
exports.PauseBankAccountFeeds = PauseBankAccountFeeds = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Account_model_1.Account.name)),
    __param(1, (0, common_1.Inject)(PlaidItem_1.PlaidItem.name)),
    __metadata("design:paramtypes", [Function, Function, UnitOfWork_service_1.UnitOfWork])
], PauseBankAccountFeeds);
//# sourceMappingURL=PauseBankAccountFeeds.service.js.map