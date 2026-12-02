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
exports.PlaidUpdateTransactions = void 0;
const PlaidSyncDB_1 = require("./PlaidSyncDB");
const PlaidItem_1 = require("../models/PlaidItem");
const common_1 = require("@nestjs/common");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const plaid_1 = require("plaid");
const Plaid_module_1 = require("../../Plaid/Plaid.module");
let PlaidUpdateTransactions = class PlaidUpdateTransactions {
    constructor(plaidSync, uow, plaidItemModel, plaidClient) {
        this.plaidSync = plaidSync;
        this.uow = uow;
        this.plaidItemModel = plaidItemModel;
        this.plaidClient = plaidClient;
    }
    async updateTransactions(plaidItemId) {
        return this.uow.withTransaction((trx) => {
            return this.updateTransactionsWork(plaidItemId, trx);
        });
    }
    async updateTransactionsWork(plaidItemId, trx) {
        const plaidItem = await this.plaidItemModel()
            .query(trx)
            .findOne({ plaidItemId })
            .forUpdate();
        if (!plaidItem || plaidItem.isPaused) {
            return { addedCount: 0, modifiedCount: 0, removedCount: 0 };
        }
        const { added, modified, removed, cursor, accessToken } = await this.fetchTransactionUpdates(plaidItem.plaidAccessToken, plaidItem.lastCursor);
        const request = { access_token: accessToken };
        const { data: { accounts, item }, } = await this.plaidClient.accountsGet(request);
        const plaidAccountsIds = accounts.map((a) => a.account_id);
        const { data: { institution }, } = await this.plaidClient.institutionsGetById({
            institution_id: item.institution_id,
            country_codes: [plaid_1.CountryCode.Us, plaid_1.CountryCode.Gb],
        });
        await this.plaidSync.syncBankAccounts(accounts, institution, item, trx);
        await this.plaidSync.syncRemoveTransactions(removed?.map((r) => r.transaction_id), trx);
        await this.plaidSync.syncAccountsTransactions(added.concat(modified), trx);
        await this.plaidSync.syncTransactionsCursor(plaidItemId, cursor, trx);
        await this.plaidSync.updateLastFeedsUpdatedAt(plaidAccountsIds, trx);
        await this.plaidSync.updateAccountsFeedsActive(plaidAccountsIds, true, trx);
        await this.plaidSync.updateAccountsBankBalance(accounts, trx);
        return {
            addedCount: added.length,
            modifiedCount: modified.length,
            removedCount: removed.length,
        };
    }
    async fetchTransactionUpdates(plaidAccessToken, lastCursor) {
        let cursor = lastCursor;
        let added = [];
        let modified = [];
        let removed = [];
        let hasMore = true;
        const batchSize = 100;
        try {
            while (hasMore) {
                const request = {
                    access_token: plaidAccessToken,
                    cursor: cursor,
                    count: batchSize,
                };
                const response = await this.plaidClient.transactionsSync(request);
                const data = response.data;
                added = added.concat(data.added);
                modified = modified.concat(data.modified);
                removed = removed.concat(data.removed);
                hasMore = data.has_more;
                cursor = data.next_cursor;
            }
        }
        catch (err) {
            console.error(`Error fetching transactions: ${err.message}`);
            cursor = lastCursor;
        }
        return { added, modified, removed, cursor, accessToken: plaidAccessToken };
    }
};
exports.PlaidUpdateTransactions = PlaidUpdateTransactions;
exports.PlaidUpdateTransactions = PlaidUpdateTransactions = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(PlaidItem_1.PlaidItem.name)),
    __param(3, (0, common_1.Inject)(Plaid_module_1.PLAID_CLIENT)),
    __metadata("design:paramtypes", [PlaidSyncDB_1.PlaidSyncDb,
        UnitOfWork_service_1.UnitOfWork, Function, plaid_1.PlaidApi])
], PlaidUpdateTransactions);
//# sourceMappingURL=PlaidUpdateTransactions.js.map