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
exports.GetRecognizedTransactionsService = void 0;
const common_1 = require("@nestjs/common");
const GetRecognizedTransactionTransformer_1 = require("./queries/GetRecognizedTransactionTransformer");
const UncategorizedBankTransaction_1 = require("../BankingTransactions/models/UncategorizedBankTransaction");
const TransformerInjectable_service_1 = require("../Transformer/TransformerInjectable.service");
let GetRecognizedTransactionsService = class GetRecognizedTransactionsService {
    constructor(transformer, uncategorizedBankTransactionModel) {
        this.transformer = transformer;
        this.uncategorizedBankTransactionModel = uncategorizedBankTransactionModel;
    }
    async getRecognizedTranactions(filter) {
        const _query = {
            page: 1,
            pageSize: 20,
            ...filter,
        };
        const { results, pagination } = await this.uncategorizedBankTransactionModel()
            .query()
            .onBuild((q) => {
            q.withGraphFetched('recognizedTransaction.assignAccount');
            q.withGraphFetched('recognizedTransaction.bankRule');
            q.whereNotNull('recognizedTransactionId');
            q.modify('notExcluded');
            q.modify('notPending');
            if (_query.accountId) {
                q.where('accountId', _query.accountId);
            }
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
            if (_query.accountId) {
                q.where('accountId', _query.accountId);
            }
        })
            .pagination(_query.page - 1, _query.pageSize);
        const data = await this.transformer.transform(results, new GetRecognizedTransactionTransformer_1.GetRecognizedTransactionTransformer());
        return { data, pagination };
    }
};
exports.GetRecognizedTransactionsService = GetRecognizedTransactionsService;
exports.GetRecognizedTransactionsService = GetRecognizedTransactionsService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(UncategorizedBankTransaction_1.UncategorizedBankTransaction.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable, Function])
], GetRecognizedTransactionsService);
//# sourceMappingURL=GetRecongizedTransactions.js.map