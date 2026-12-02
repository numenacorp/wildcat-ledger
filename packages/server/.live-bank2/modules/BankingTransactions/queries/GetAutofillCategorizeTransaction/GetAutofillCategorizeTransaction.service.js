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
exports.GetAutofillCategorizeTransactionService = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const GetAutofillCategorizeTransactionTransformer_1 = require("./GetAutofillCategorizeTransactionTransformer");
const UncategorizedBankTransaction_1 = require("../../models/UncategorizedBankTransaction");
const TransformerInjectable_service_1 = require("../../../Transformer/TransformerInjectable.service");
let GetAutofillCategorizeTransactionService = class GetAutofillCategorizeTransactionService {
    constructor(transformer, uncategorizedBankTransactionModel) {
        this.transformer = transformer;
        this.uncategorizedBankTransactionModel = uncategorizedBankTransactionModel;
    }
    async getAutofillCategorizeTransaction(uncategorizeTransactionsId) {
        const uncategorizeTransactionsIds = (0, lodash_1.uniq)((0, lodash_1.castArray)(uncategorizeTransactionsId));
        const uncategorizedTransactions = await this.uncategorizedBankTransactionModel()
            .query()
            .whereIn('id', uncategorizeTransactionsIds)
            .withGraphFetched('recognizedTransaction.assignAccount')
            .withGraphFetched('recognizedTransaction.bankRule')
            .throwIfNotFound();
        return this.transformer.transform({}, new GetAutofillCategorizeTransactionTransformer_1.GetAutofillCategorizeTransctionTransformer(), {
            uncategorizedTransactions,
            firstUncategorizedTransaction: (0, lodash_1.first)(uncategorizedTransactions),
        });
    }
};
exports.GetAutofillCategorizeTransactionService = GetAutofillCategorizeTransactionService;
exports.GetAutofillCategorizeTransactionService = GetAutofillCategorizeTransactionService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(UncategorizedBankTransaction_1.UncategorizedBankTransaction.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable, Function])
], GetAutofillCategorizeTransactionService);
//# sourceMappingURL=GetAutofillCategorizeTransaction.service.js.map