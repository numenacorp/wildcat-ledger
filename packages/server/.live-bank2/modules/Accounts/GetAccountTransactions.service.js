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
exports.GetAccountTransactionsService = void 0;
const AccountTransaction_transformer_1 = require("./AccountTransaction.transformer");
const AccountTransaction_model_1 = require("./models/AccountTransaction.model");
const Account_model_1 = require("./models/Account.model");
const common_1 = require("@nestjs/common");
const TransformerInjectable_service_1 = require("../Transformer/TransformerInjectable.service");
let GetAccountTransactionsService = class GetAccountTransactionsService {
    constructor(transformer, accountTransaction, account) {
        this.transformer = transformer;
        this.accountTransaction = accountTransaction;
        this.account = account;
        this.getAccountsTransactions = async (filter) => {
            if (filter.accountId) {
                await this.account().query().findById(filter.accountId).throwIfNotFound();
            }
            const transactions = await this.accountTransaction()
                .query()
                .onBuild((query) => {
                query.orderBy('date', 'DESC');
                if (filter.accountId) {
                    query.where('account_id', filter.accountId);
                }
                query.withGraphFetched('account');
                query.withGraphFetched('contact');
                query.limit(filter.limit || 50);
            });
            return this.transformer.transform(transactions, new AccountTransaction_transformer_1.AccountTransactionTransformer());
        };
    }
};
exports.GetAccountTransactionsService = GetAccountTransactionsService;
exports.GetAccountTransactionsService = GetAccountTransactionsService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(AccountTransaction_model_1.AccountTransaction.name)),
    __param(2, (0, common_1.Inject)(Account_model_1.Account.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable, Function, Function])
], GetAccountTransactionsService);
//# sourceMappingURL=GetAccountTransactions.service.js.map