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
exports.GetUncategorizedBankTransactionService = void 0;
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const common_1 = require("@nestjs/common");
const UncategorizedBankTransaction_1 = require("../models/UncategorizedBankTransaction");
const UncategorizedTransaction_transformer_1 = require("../../BankingCategorize/commands/UncategorizedTransaction.transformer");
let GetUncategorizedBankTransactionService = class GetUncategorizedBankTransactionService {
    constructor(transformer, uncategorizedBankTransactionModel) {
        this.transformer = transformer;
        this.uncategorizedBankTransactionModel = uncategorizedBankTransactionModel;
    }
    async getTransaction(uncategorizedTransactionId) {
        const transaction = await this.uncategorizedBankTransactionModel()
            .query()
            .findById(uncategorizedTransactionId)
            .withGraphFetched('account')
            .throwIfNotFound();
        return this.transformer.transform(transaction, new UncategorizedTransaction_transformer_1.UncategorizedTransactionTransformer());
    }
};
exports.GetUncategorizedBankTransactionService = GetUncategorizedBankTransactionService;
exports.GetUncategorizedBankTransactionService = GetUncategorizedBankTransactionService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(UncategorizedBankTransaction_1.UncategorizedBankTransaction.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable, Function])
], GetUncategorizedBankTransactionService);
//# sourceMappingURL=GetUncategorizedBankTransaction.service.js.map