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
exports.RevertRecognizedTransactionsService = void 0;
const lodash_1 = require("lodash");
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const RecognizedBankTransaction_1 = require("../models/RecognizedBankTransaction");
const UncategorizedBankTransaction_1 = require("../../BankingTransactions/models/UncategorizedBankTransaction");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
let RevertRecognizedTransactionsService = class RevertRecognizedTransactionsService {
    constructor(eventPublisher, uow, recognizedBankTransactionModel, uncategorizedBankTransactionModel) {
        this.eventPublisher = eventPublisher;
        this.uow = uow;
        this.recognizedBankTransactionModel = recognizedBankTransactionModel;
        this.uncategorizedBankTransactionModel = uncategorizedBankTransactionModel;
    }
    async revertRecognizedTransactions(ruleId, transactionsCriteria, trx) {
        const rulesIds = (0, lodash_1.castArray)(ruleId);
        return this.uow.withTransaction(async (trx) => {
            const uncategorizedTransactions = await this.uncategorizedBankTransactionModel()
                .query(trx)
                .onBuild((q) => {
                q.withGraphJoined('recognizedTransaction');
                q.whereNotNull('recognizedTransaction.id');
                if (rulesIds.length > 0) {
                    q.whereIn('recognizedTransaction.bankRuleId', rulesIds);
                }
                if (transactionsCriteria?.accountId) {
                    q.where('accountId', transactionsCriteria.accountId);
                }
                if (transactionsCriteria?.batch) {
                    q.where('batch', transactionsCriteria.batch);
                }
            });
            const uncategorizedTransactionIds = uncategorizedTransactions.map((r) => r.id);
            await this.uncategorizedBankTransactionModel()
                .query(trx)
                .whereIn('id', uncategorizedTransactionIds)
                .patch({
                recognizedTransactionId: null,
            });
            await this.recognizedBankTransactionModel()
                .query(trx)
                .whereIn('uncategorizedTransactionId', uncategorizedTransactionIds)
                .delete();
            if (uncategorizedTransactionIds.length > 0) {
                await this.eventPublisher.emitAsync(events_1.events.bankRecognize.onReverted, {
                    ruleId,
                    uncategorizedTransactionIds,
                    trx,
                });
            }
        }, trx);
    }
};
exports.RevertRecognizedTransactionsService = RevertRecognizedTransactionsService;
exports.RevertRecognizedTransactionsService = RevertRecognizedTransactionsService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(RecognizedBankTransaction_1.RecognizedBankTransaction.name)),
    __param(3, (0, common_1.Inject)(UncategorizedBankTransaction_1.UncategorizedBankTransaction.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork, Function, Function])
], RevertRecognizedTransactionsService);
//# sourceMappingURL=RevertRecognizedTransactions.service.js.map