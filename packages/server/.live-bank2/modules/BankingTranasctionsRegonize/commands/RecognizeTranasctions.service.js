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
exports.RecognizeTranasctionsService = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const promise_pool_1 = require("@supercharge/promise-pool");
const event_emitter_1 = require("@nestjs/event-emitter");
const _utils_1 = require("../_utils");
const events_1 = require("../../../common/events/events");
const BankRule_1 = require("../../BankRules/models/BankRule");
const RecognizedBankTransaction_1 = require("../models/RecognizedBankTransaction");
const UncategorizedBankTransaction_1 = require("../../BankingTransactions/models/UncategorizedBankTransaction");
let RecognizeTranasctionsService = class RecognizeTranasctionsService {
    constructor(eventPublisher, uncategorizedCashflowTransactionModel, recognizedBankTransactionModel, bankRuleModel) {
        this.eventPublisher = eventPublisher;
        this.uncategorizedCashflowTransactionModel = uncategorizedCashflowTransactionModel;
        this.recognizedBankTransactionModel = recognizedBankTransactionModel;
        this.bankRuleModel = bankRuleModel;
    }
    async markBankRuleAsRecognized(bankRule, transaction, trx) {
        const recognizedTransaction = await this.recognizedBankTransactionModel()
            .query(trx)
            .insert({
            bankRuleId: bankRule.id,
            uncategorizedTransactionId: transaction.id,
            assignedCategory: bankRule.assignCategory,
            assignedAccountId: bankRule.assignAccountId,
            assignedPayee: bankRule.assignPayee,
            assignedMemo: bankRule.assignMemo,
        });
        await this.uncategorizedCashflowTransactionModel()
            .query(trx)
            .findById(transaction.id)
            .patch({
            recognizedTransactionId: recognizedTransaction.id,
        });
        return transaction.id;
    }
    async recognizeTransactions(ruleId, transactionsCriteria, trx) {
        const uncategorizedTranasctions = await this.uncategorizedCashflowTransactionModel()
            .query(trx)
            .onBuild((query) => {
            query.modify('notRecognized');
            query.modify('notCategorized');
            if (transactionsCriteria?.batch) {
                query.where('batch', transactionsCriteria.batch);
            }
            if (transactionsCriteria?.accountId) {
                query.where('accountId', transactionsCriteria.accountId);
            }
        });
        const bankRules = await this.bankRuleModel()
            .query(trx)
            .onBuild((q) => {
            const rulesIds = !(0, lodash_1.isEmpty)(ruleId) ? (0, lodash_1.castArray)(ruleId) : [];
            if (rulesIds?.length > 0) {
                q.whereIn('id', rulesIds);
            }
            q.withGraphFetched('conditions');
            q.orderBy('order', 'asc');
        });
        const recognizedTransactionIds = [];
        const recognizeTransaction = async (transaction) => {
            const applicableBankRules = (0, _utils_1.getApplicableBankRules)(bankRules, transaction.accountId);
            const recognizedBankRule = (0, _utils_1.bankRulesMatchTransaction)(transaction, applicableBankRules);
            if (recognizedBankRule) {
                const recognizedId = await this.markBankRuleAsRecognized(recognizedBankRule, transaction, trx);
                recognizedTransactionIds.push(recognizedId);
            }
        };
        const result = await promise_pool_1.PromisePool.withConcurrency(MIGRATION_CONCURRENCY)
            .for(uncategorizedTranasctions)
            .process((transaction) => {
            return recognizeTransaction(transaction);
        });
        if (recognizedTransactionIds.length > 0) {
            await this.eventPublisher.emitAsync(events_1.events.bankRecognize.onRecognized, {
                ruleId,
                uncategorizedTransactionIds: recognizedTransactionIds,
                recognizedCount: recognizedTransactionIds.length,
                trx,
            });
        }
        if (result.errors.length > 0) {
            throw result.errors[0].raw ?? result.errors[0];
        }
    }
    async regonizeTransaction(_uncategorizedTransaction) { }
};
exports.RecognizeTranasctionsService = RecognizeTranasctionsService;
exports.RecognizeTranasctionsService = RecognizeTranasctionsService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(UncategorizedBankTransaction_1.UncategorizedBankTransaction.name)),
    __param(2, (0, common_1.Inject)(RecognizedBankTransaction_1.RecognizedBankTransaction.name)),
    __param(3, (0, common_1.Inject)(BankRule_1.BankRule.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2, Function, Function, Function])
], RecognizeTranasctionsService);
const MIGRATION_CONCURRENCY = 10;
//# sourceMappingURL=RecognizeTranasctions.service.js.map