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
exports.UncategorizeBankTransactionService = void 0;
const utils_1 = require("../../BankingTransactions/utils");
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const events_1 = require("../../../common/events/events");
const UncategorizedBankTransaction_1 = require("../../BankingTransactions/models/UncategorizedBankTransaction");
let UncategorizeBankTransactionService = class UncategorizeBankTransactionService {
    constructor(eventPublisher, uow, uncategorizedBankTransactionModel) {
        this.eventPublisher = eventPublisher;
        this.uow = uow;
        this.uncategorizedBankTransactionModel = uncategorizedBankTransactionModel;
    }
    async uncategorize(uncategorizedTransactionId) {
        const oldMainUncategorizedTransaction = await this.uncategorizedBankTransactionModel()
            .query()
            .findById(uncategorizedTransactionId)
            .throwIfNotFound();
        (0, utils_1.validateTransactionShouldBeCategorized)(oldMainUncategorizedTransaction);
        const associatedUncategorizedTransactions = await this.uncategorizedBankTransactionModel()
            .query()
            .where('categorizeRefId', oldMainUncategorizedTransaction.categorizeRefId)
            .where('categorizeRefType', oldMainUncategorizedTransaction.categorizeRefType)
            .whereNot('id', uncategorizedTransactionId);
        const oldUncategorizedTransactions = [
            oldMainUncategorizedTransaction,
            ...associatedUncategorizedTransactions,
        ];
        const oldUncategoirzedTransactionsIds = oldUncategorizedTransactions.map((t) => t.id);
        return this.uow.withTransaction(async (trx) => {
            await this.eventPublisher.emitAsync(events_1.events.cashflow.onTransactionUncategorizing, {
                uncategorizedTransactionId,
                oldUncategorizedTransactions,
                trx,
            });
            await this.uncategorizedBankTransactionModel()
                .query(trx)
                .whereIn('id', oldUncategoirzedTransactionsIds)
                .patch({
                categorized: false,
                categorizeRefId: null,
                categorizeRefType: null,
            });
            const uncategorizedTransactions = await this.uncategorizedBankTransactionModel()
                .query(trx)
                .whereIn('id', oldUncategoirzedTransactionsIds);
            await this.eventPublisher.emitAsync(events_1.events.cashflow.onTransactionUncategorized, {
                uncategorizedTransactionId,
                oldMainUncategorizedTransaction,
                uncategorizedTransactions,
                oldUncategorizedTransactions,
                trx,
            });
            return oldUncategoirzedTransactionsIds;
        });
    }
};
exports.UncategorizeBankTransactionService = UncategorizeBankTransactionService;
exports.UncategorizeBankTransactionService = UncategorizeBankTransactionService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(UncategorizedBankTransaction_1.UncategorizedBankTransaction.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork, Function])
], UncategorizeBankTransactionService);
//# sourceMappingURL=UncategorizeBankTransaction.service.js.map