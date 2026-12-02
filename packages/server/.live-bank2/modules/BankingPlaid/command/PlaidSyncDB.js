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
exports.PlaidSyncDb = void 0;
const R = require("ramda");
const bluebird = require("bluebird");
const uniqid = require("uniqid");
const lodash_1 = require("lodash");
const utils_1 = require("../utils");
const event_emitter_1 = require("@nestjs/event-emitter");
const RemovePendingUncategorizedTransaction_service_1 = require("../../BankingTransactions/commands/RemovePendingUncategorizedTransaction.service");
const CreateAccount_service_1 = require("../../Accounts/CreateAccount.service");
const Account_model_1 = require("../../Accounts/models/Account.model");
const events_1 = require("../../../common/events/events");
const PlaidItem_1 = require("../models/PlaidItem");
const UncategorizedBankTransaction_1 = require("../../BankingTransactions/models/UncategorizedBankTransaction");
const common_1 = require("@nestjs/common");
const CreateUncategorizedTransaction_service_1 = require("../../BankingCategorize/commands/CreateUncategorizedTransaction.service");
const CONCURRENCY_ASYNC = 10;
let PlaidSyncDb = class PlaidSyncDb {
    constructor(createAccountService, createUncategorizedTransaction, removePendingTransaction, eventPublisher, accountModel, plaidItemModel, uncategorizedBankTransactionModel) {
        this.createAccountService = createAccountService;
        this.createUncategorizedTransaction = createUncategorizedTransaction;
        this.removePendingTransaction = removePendingTransaction;
        this.eventPublisher = eventPublisher;
        this.accountModel = accountModel;
        this.plaidItemModel = plaidItemModel;
        this.uncategorizedBankTransactionModel = uncategorizedBankTransactionModel;
    }
    async syncBankAccount(createBankAccountDTO, trx) {
        const plaidAccount = await this.accountModel()
            .query(trx)
            .findOne('plaidAccountId', createBankAccountDTO.plaidAccountId);
        if (plaidAccount) {
            return;
        }
        await this.createAccountService.createAccount(createBankAccountDTO, trx, {
            ignoreUniqueName: true,
            ignoreAccountCode: true,
        });
    }
    async syncBankAccounts(plaidAccounts, institution, item, trx) {
        const transformToPlaidAccounts = R.curry(utils_1.transformPlaidAccountToCreateAccount)(item, institution);
        const accountCreateDTOs = R.map(transformToPlaidAccounts)(plaidAccounts);
        await bluebird.map(accountCreateDTOs, (createAccountDTO) => this.syncBankAccount(createAccountDTO, trx), { concurrency: CONCURRENCY_ASYNC });
    }
    async syncAccountTranactions(plaidAccountId, plaidTranasctions, trx) {
        const batch = uniqid();
        const cashflowAccount = await this.accountModel()
            .query(trx)
            .findOne({ plaidAccountId })
            .throwIfNotFound();
        const transformTransaction = R.curry(utils_1.transformPlaidTrxsToCashflowCreate)(cashflowAccount.id);
        const uncategorizedTransDTOs = R.map(transformTransaction)(plaidTranasctions);
        await bluebird.map(uncategorizedTransDTOs, (uncategoriedDTO) => this.createUncategorizedTransaction.create({ ...uncategoriedDTO, batch }, trx), { concurrency: 1 });
        await this.eventPublisher.emitAsync(events_1.events.plaid.onTransactionsSynced, {
            plaidAccountId,
            batch,
            trx,
        });
    }
    async syncAccountsTransactions(plaidAccountsTransactions, trx) {
        const groupedTrnsxByAccountId = (0, lodash_1.entries)((0, lodash_1.groupBy)(plaidAccountsTransactions, 'account_id'));
        await bluebird.map(groupedTrnsxByAccountId, ([plaidAccountId, plaidTransactions]) => {
            return this.syncAccountTranactions(plaidAccountId, plaidTransactions, trx);
        }, { concurrency: CONCURRENCY_ASYNC });
    }
    async syncRemoveTransactions(plaidTransactionsIds, trx) {
        const uncategorizedTransactions = await this.uncategorizedBankTransactionModel()
            .query(trx)
            .whereIn('plaidTransactionId', plaidTransactionsIds);
        const uncategorizedTransactionsIds = uncategorizedTransactions.map((trans) => trans.id);
        await bluebird.map(uncategorizedTransactionsIds, (uncategorizedTransactionId) => this.removePendingTransaction.removePendingTransaction(uncategorizedTransactionId, trx), { concurrency: CONCURRENCY_ASYNC });
    }
    async syncTransactionsCursor(plaidItemId, lastCursor, trx) {
        await this.plaidItemModel()
            .query(trx)
            .findOne({ plaidItemId })
            .patch({ lastCursor });
    }
    async updateLastFeedsUpdatedAt(plaidAccountIds, trx) {
        await this.accountModel()
            .query(trx)
            .whereIn('plaid_account_id', plaidAccountIds)
            .patch({
            lastFeedsUpdatedAt: new Date(),
        });
    }
    async updateAccountsFeedsActive(plaidAccountIds, isFeedsActive = true, trx) {
        await this.accountModel()
            .query(trx)
            .whereIn('plaid_account_id', plaidAccountIds)
            .patch({
            isFeedsActive,
        });
    }
    async updateAccountsBankBalance(plaidAccounts, trx) {
        const balancedPlaidAccounts = plaidAccounts.filter((plaidAccount) => plaidAccount.balances.current !== null);
        await bluebird.map(balancedPlaidAccounts, (plaidAccount) => this.accountModel()
            .query(trx)
            .where('plaid_account_id', plaidAccount.account_id)
            .patch({ bankBalance: plaidAccount.balances.current }), { concurrency: CONCURRENCY_ASYNC });
    }
};
exports.PlaidSyncDb = PlaidSyncDb;
exports.PlaidSyncDb = PlaidSyncDb = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, common_1.Inject)(Account_model_1.Account.name)),
    __param(5, (0, common_1.Inject)(PlaidItem_1.PlaidItem.name)),
    __param(6, (0, common_1.Inject)(UncategorizedBankTransaction_1.UncategorizedBankTransaction.name)),
    __metadata("design:paramtypes", [CreateAccount_service_1.CreateAccountService,
        CreateUncategorizedTransaction_service_1.CreateUncategorizedTransactionService,
        RemovePendingUncategorizedTransaction_service_1.RemovePendingUncategorizedTransaction,
        event_emitter_1.EventEmitter2, Function, Function, Function])
], PlaidSyncDb);
//# sourceMappingURL=PlaidSyncDB.js.map