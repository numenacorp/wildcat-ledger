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
exports.GetUncategorizedTransactions = void 0;
const common_1 = require("@nestjs/common");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const UncategorizedBankTransaction_1 = require("../models/UncategorizedBankTransaction");
const UncategorizedTransaction_transformer_1 = require("../../BankingCategorize/commands/UncategorizedTransaction.transformer");
let GetUncategorizedTransactions = class GetUncategorizedTransactions {
    constructor(transformer, uncategorizedBankTransactionModel) {
        this.transformer = transformer;
        this.uncategorizedBankTransactionModel = uncategorizedBankTransactionModel;
    }
    async getTransactions(accountId, query) {
        const _query = {
            page: 1,
            pageSize: 20,
            ...query,
        };
        const { results, pagination } = await this.uncategorizedBankTransactionModel()
            .query()
            .onBuild((q) => {
            q.where('accountId', accountId);
            q.where('categorized', false);
            q.modify('notExcluded');
            q.modify('notPending');
            q.withGraphFetched('account');
            q.withGraphFetched('recognizedTransaction.assignAccount');
            q.withGraphJoined('matchedBankTransactions');
            q.whereNull('matchedBankTransactions.id');
            q.orderBy('date', 'DESC');
            if (_query.minDate) {
                q.modify('fromDate', _query.minDate);
            }
            if (_query.maxDate) {
                q.modify('toDate', _query.maxDate);
            }
            if (_query.minAmount) {
                q.modify('minAmount', _query.minAmount);
            }
            if (_query.maxAmount) {
                q.modify('maxAmount', _query.maxAmount);
            }
        })
            .pagination(_query.page - 1, _query.pageSize);
        const data = await this.transformer.transform(results, new UncategorizedTransaction_transformer_1.UncategorizedTransactionTransformer());
        return {
            data,
            pagination,
        };
    }
};
exports.GetUncategorizedTransactions = GetUncategorizedTransactions;
exports.GetUncategorizedTransactions = GetUncategorizedTransactions = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(UncategorizedBankTransaction_1.UncategorizedBankTransaction.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable, Function])
], GetUncategorizedTransactions);
//# sourceMappingURL=GetUncategorizedTransactions.js.map