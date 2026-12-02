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
exports.GetMatchedTransactionsByManualJournals = void 0;
const common_1 = require("@nestjs/common");
const GetMatchedTransactionManualJournalsTransformer_1 = require("./GetMatchedTransactionManualJournalsTransformer");
const GetMatchedTransactionsByType_1 = require("./GetMatchedTransactionsByType");
const ManualJournal_1 = require("../../ManualJournals/models/ManualJournal");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
let GetMatchedTransactionsByManualJournals = class GetMatchedTransactionsByManualJournals extends GetMatchedTransactionsByType_1.GetMatchedTransactionsByType {
    constructor(transformer, manualJournalModel) {
        super();
        this.transformer = transformer;
        this.manualJournalModel = manualJournalModel;
    }
    async getMatchedTransactions(filter) {
        const accountId = 1000;
        const manualJournals = await this.manualJournalModel()
            .query()
            .onBuild((query) => {
            query.withGraphJoined('matchedBankTransaction');
            query.whereNull('matchedBankTransaction.id');
            query.withGraphJoined('entries');
            query.where('entries.accountId', accountId);
            query.modify('filterByPublished');
            if (filter.fromDate) {
                query.where('date', '>=', filter.fromDate);
            }
            if (filter.toDate) {
                query.where('date', '<=', filter.toDate);
            }
            if (filter.minAmount) {
                query.where('amount', '>=', filter.minAmount);
            }
            if (filter.maxAmount) {
                query.where('amount', '<=', filter.maxAmount);
            }
        });
        return this.transformer.transform(manualJournals, new GetMatchedTransactionManualJournalsTransformer_1.GetMatchedTransactionManualJournalsTransformer());
    }
    async getMatchedTransaction(transactionId) {
        const manualJournal = await this.manualJournalModel()
            .query()
            .findById(transactionId)
            .whereNotExists(ManualJournal_1.ManualJournal.relatedQuery('matchedBankTransaction'))
            .throwIfNotFound();
        return this.transformer.transform(manualJournal, new GetMatchedTransactionManualJournalsTransformer_1.GetMatchedTransactionManualJournalsTransformer());
    }
};
exports.GetMatchedTransactionsByManualJournals = GetMatchedTransactionsByManualJournals;
exports.GetMatchedTransactionsByManualJournals = GetMatchedTransactionsByManualJournals = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(ManualJournal_1.ManualJournal.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable, Function])
], GetMatchedTransactionsByManualJournals);
//# sourceMappingURL=GetMatchedTransactionsByManualJournals.service.js.map