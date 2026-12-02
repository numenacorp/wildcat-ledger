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
exports.DisconnectBankAccountService = void 0;
const common_1 = require("@nestjs/common");
const plaid_1 = require("plaid");
const BankAccounts_types_1 = require("../types/BankAccounts.types");
const accounts_1 = require("../../../constants/accounts");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const Account_model_1 = require("../../Accounts/models/Account.model");
const PlaidItem_1 = require("../../BankingPlaid/models/PlaidItem");
const ServiceError_1 = require("../../Items/ServiceError");
const events_1 = require("../../../common/events/events");
const event_emitter_1 = require("@nestjs/event-emitter");
const Plaid_module_1 = require("../../Plaid/Plaid.module");
let DisconnectBankAccountService = class DisconnectBankAccountService {
    constructor(eventPublisher, uow, plaidClient, accountModel, plaidItemModel) {
        this.eventPublisher = eventPublisher;
        this.uow = uow;
        this.plaidClient = plaidClient;
        this.accountModel = accountModel;
        this.plaidItemModel = plaidItemModel;
    }
    async disconnectBankAccount(bankAccountId) {
        const account = await this.accountModel()
            .query()
            .findById(bankAccountId)
            .whereIn('account_type', [
            accounts_1.ACCOUNT_TYPE.CASH,
            accounts_1.ACCOUNT_TYPE.BANK,
            accounts_1.ACCOUNT_TYPE.CREDIT_CARD,
        ])
            .withGraphFetched('plaidItem')
            .throwIfNotFound();
        const oldPlaidItem = account.plaidItem;
        if (!oldPlaidItem) {
            throw new ServiceError_1.ServiceError(BankAccounts_types_1.ERRORS.BANK_ACCOUNT_NOT_CONNECTED);
        }
        return this.uow.withTransaction(async (trx) => {
            await this.eventPublisher.emitAsync(events_1.events.bankAccount.onDisconnecting, {
                bankAccountId,
            });
            await this.plaidItemModel()
                .query(trx)
                .findOne('plaidItemId', account.plaidItemId)
                .delete();
            await this.accountModel().query(trx).findById(bankAccountId).patch({
                plaidAccountId: null,
                plaidItemId: null,
                isFeedsActive: false,
            });
            await this.plaidClient.itemRemove({
                access_token: oldPlaidItem.plaidAccessToken,
            });
            await this.eventPublisher.emitAsync(events_1.events.bankAccount.onDisconnected, {
                bankAccountId,
                trx,
            });
        });
    }
};
exports.DisconnectBankAccountService = DisconnectBankAccountService;
exports.DisconnectBankAccountService = DisconnectBankAccountService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(Plaid_module_1.PLAID_CLIENT)),
    __param(3, (0, common_1.Inject)(Account_model_1.Account.name)),
    __param(4, (0, common_1.Inject)(PlaidItem_1.PlaidItem.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork,
        plaid_1.PlaidApi, Function, Function])
], DisconnectBankAccountService);
//# sourceMappingURL=DisconnectBankAccount.service.js.map