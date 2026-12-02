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
exports.CategorizeBankTransaction = void 0;
const lodash_1 = require("lodash");
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const utils_1 = require("../../BankingTransactions/utils");
const CommandCasflowValidator_service_1 = require("../../BankingTransactions/commands/CommandCasflowValidator.service");
const CreateBankTransaction_service_1 = require("../../BankingTransactions/commands/CreateBankTransaction.service");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const UncategorizedBankTransaction_1 = require("../../BankingTransactions/models/UncategorizedBankTransaction");
const events_1 = require("../../../common/events/events");
let CategorizeBankTransaction = class CategorizeBankTransaction {
    constructor(eventPublisher, uow, commandValidators, createBankTransaction, uncategorizedBankTransactionModel) {
        this.eventPublisher = eventPublisher;
        this.uow = uow;
        this.commandValidators = commandValidators;
        this.createBankTransaction = createBankTransaction;
        this.uncategorizedBankTransactionModel = uncategorizedBankTransactionModel;
    }
    async categorize(uncategorizedTransactionId, categorizeDTO) {
        const uncategorizedTransactionIds = (0, lodash_1.castArray)(uncategorizedTransactionId);
        const oldUncategorizedTransactions = await this.uncategorizedBankTransactionModel()
            .query()
            .whereIn('id', uncategorizedTransactionIds)
            .throwIfNotFound();
        (0, utils_1.validateUncategorizedTransactionsNotExcluded)(oldUncategorizedTransactions);
        this.commandValidators.validateTransactionsShouldNotCategorized(oldUncategorizedTransactions);
        this.commandValidators.validateUncategorizeTransactionType(oldUncategorizedTransactions, categorizeDTO.transactionType);
        return this.uow.withTransaction(async (trx) => {
            await this.eventPublisher.emitAsync(events_1.events.cashflow.onTransactionCategorizing, {
                oldUncategorizedTransactions,
                trx,
            });
            const cashflowTransactionDTO = (0, utils_1.transformCategorizeTransToCashflow)(oldUncategorizedTransactions, categorizeDTO);
            const cashflowTransaction = await this.createBankTransaction.newCashflowTransaction(cashflowTransactionDTO);
            await this.uncategorizedBankTransactionModel()
                .query(trx)
                .whereIn('id', uncategorizedTransactionIds)
                .patch({
                categorized: true,
                categorizeRefType: 'CashflowTransaction',
                categorizeRefId: cashflowTransaction.id,
            });
            const uncategorizedTransactions = await this.uncategorizedBankTransactionModel()
                .query(trx)
                .whereIn('id', uncategorizedTransactionIds);
            await this.eventPublisher.emitAsync(events_1.events.cashflow.onTransactionCategorized, {
                cashflowTransaction,
                uncategorizedTransactions,
                oldUncategorizedTransactions,
                categorizeDTO,
                trx,
            });
        });
    }
};
exports.CategorizeBankTransaction = CategorizeBankTransaction;
exports.CategorizeBankTransaction = CategorizeBankTransaction = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, common_1.Inject)(UncategorizedBankTransaction_1.UncategorizedBankTransaction.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork,
        CommandCasflowValidator_service_1.CommandBankTransactionValidator,
        CreateBankTransaction_service_1.CreateBankTransactionService, Function])
], CategorizeBankTransaction);
//# sourceMappingURL=CategorizeBankTransaction.js.map