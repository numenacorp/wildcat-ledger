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
exports.DisconnectPlaidItemOnAccountDeleted = void 0;
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const events_1 = require("../../../common/events/events");
const PlaidItem_1 = require("../../BankingPlaid/models/PlaidItem");
const Account_model_1 = require("../../Accounts/models/Account.model");
const plaid_1 = require("plaid");
const Plaid_module_1 = require("../../Plaid/Plaid.module");
let DisconnectPlaidItemOnAccountDeleted = class DisconnectPlaidItemOnAccountDeleted {
    constructor(plaidClient, plaidItemModel, accountModel) {
        this.plaidClient = plaidClient;
        this.plaidItemModel = plaidItemModel;
        this.accountModel = accountModel;
    }
    async handleDisconnectPlaidItemOnAccountDelete({ oldAccount, trx, }) {
        if (!oldAccount.plaidItemId)
            return;
        const oldPlaidItem = await this.plaidItemModel()
            .query(trx)
            .findOne('plaidItemId', oldAccount.plaidItemId);
        await this.accountModel()
            .query(trx)
            .where('plaidItemId', oldAccount.plaidItemId)
            .patch({
            plaidAccountId: null,
            plaidItemId: null,
        });
        await this.plaidItemModel()
            .query(trx)
            .findOne('plaidItemId', oldAccount.plaidItemId)
            .delete();
        if (oldPlaidItem) {
            await this.plaidClient.itemRemove({
                access_token: oldPlaidItem.plaidAccessToken,
            });
        }
    }
};
exports.DisconnectPlaidItemOnAccountDeleted = DisconnectPlaidItemOnAccountDeleted;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.accounts.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DisconnectPlaidItemOnAccountDeleted.prototype, "handleDisconnectPlaidItemOnAccountDelete", null);
exports.DisconnectPlaidItemOnAccountDeleted = DisconnectPlaidItemOnAccountDeleted = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Plaid_module_1.PLAID_CLIENT)),
    __param(1, (0, common_1.Inject)(PlaidItem_1.PlaidItem.name)),
    __param(2, (0, common_1.Inject)(Account_model_1.Account.name)),
    __metadata("design:paramtypes", [plaid_1.PlaidApi, Function, Function])
], DisconnectPlaidItemOnAccountDeleted);
//# sourceMappingURL=DisconnectPlaidItemOnAccountDeleted.js.map