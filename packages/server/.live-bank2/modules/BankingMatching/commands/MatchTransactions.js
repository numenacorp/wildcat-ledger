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
exports.MatchBankTransactions = void 0;
const lodash_1 = require("lodash");
const common_1 = require("@nestjs/common");
const promise_pool_1 = require("@supercharge/promise-pool");
const types_1 = require("../types");
const MatchTransactionsTypes_1 = require("./MatchTransactionsTypes");
const _utils_1 = require("../_utils");
const event_emitter_1 = require("@nestjs/event-emitter");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const ServiceError_1 = require("../../Items/ServiceError");
const UncategorizedBankTransaction_1 = require("../../BankingTransactions/models/UncategorizedBankTransaction");
const events_1 = require("../../../common/events/events");
let MatchBankTransactions = class MatchBankTransactions {
    constructor(uow, eventPublisher, matchedBankTransactions, uncategorizedBankTransactionModel) {
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.matchedBankTransactions = matchedBankTransactions;
        this.uncategorizedBankTransactionModel = uncategorizedBankTransactionModel;
    }
    async validate(uncategorizedTransactionId, matchedTransactions, trx) {
        const uncategorizedTransactionIds = (0, lodash_1.castArray)(uncategorizedTransactionId);
        const uncategorizedTransactionsQuery = this.uncategorizedBankTransactionModel()
            .query(trx)
            .whereIn('id', uncategorizedTransactionIds)
            .orderBy('id')
            .withGraphFetched('matchedBankTransactions')
            .throwIfNotFound();
        if (trx) {
            uncategorizedTransactionsQuery.forUpdate();
        }
        const uncategorizedTransactions = await uncategorizedTransactionsQuery;
        (0, _utils_1.validateUncategorizedTransactionsNotMatched)(uncategorizedTransactions);
        (0, _utils_1.validateUncategorizedTransactionsExcluded)(uncategorizedTransactions);
        const validateMatchedTransaction = async (matchedTransaction) => {
            const getMatchedTransactionsService = this.matchedBankTransactions.registry.get(matchedTransaction.referenceType);
            if (!getMatchedTransactionsService) {
                throw new ServiceError_1.ServiceError(types_1.ERRORS.RESOURCE_TYPE_MATCHING_TRANSACTION_INVALID);
            }
            const foundMatchedTransaction = await getMatchedTransactionsService.getMatchedTransaction(matchedTransaction.referenceId);
            if (!foundMatchedTransaction) {
                throw new ServiceError_1.ServiceError(types_1.ERRORS.RESOURCE_ID_MATCHING_TRANSACTION_INVALID);
            }
            return foundMatchedTransaction;
        };
        const validatationResult = await promise_pool_1.PromisePool.withConcurrency(10)
            .for(matchedTransactions)
            .process(validateMatchedTransaction);
        if (validatationResult.errors?.length > 0) {
            const error = validatationResult.errors.map((er) => er.raw)[0];
            throw new ServiceError_1.ServiceError(error);
        }
        const totalMatchedTranasctions = (0, _utils_1.sumMatchTranasctions)(validatationResult.results);
        const totalUncategorizedTransactions = (0, _utils_1.sumUncategorizedTransactions)(uncategorizedTransactions);
        const tolerance = 0.01;
        const difference = Math.abs(totalUncategorizedTransactions - totalMatchedTranasctions);
        if (difference > tolerance) {
            throw new ServiceError_1.ServiceError(types_1.ERRORS.TOTAL_MATCHING_TRANSACTIONS_INVALID);
        }
    }
    async matchTransaction(uncategorizedTransactionId, matchedTransactionsDto) {
        const uncategorizedTransactionIds = (0, lodash_1.castArray)(uncategorizedTransactionId);
        const matchedTransactions = (0, lodash_1.castArray)(matchedTransactionsDto);
        return this.uow.withTransaction(async (trx) => {
            await this.validate(uncategorizedTransactionIds, matchedTransactions, trx);
            await this.eventPublisher.emitAsync(events_1.events.bankMatch.onMatching, {
                uncategorizedTransactionIds,
                matchedTransactions,
                trx,
            });
            const matchingResult = await promise_pool_1.PromisePool.withConcurrency(10)
                .for(matchedTransactions)
                .process(async (matchedTransaction) => {
                const getMatchedTransactionsService = this.matchedBankTransactions.registry.get(matchedTransaction.referenceType);
                await getMatchedTransactionsService.createMatchedTransaction(uncategorizedTransactionIds, matchedTransaction, trx);
            });
            if (matchingResult.errors?.length > 0) {
                throw matchingResult.errors[0].raw;
            }
            await this.eventPublisher.emitAsync(events_1.events.bankMatch.onMatched, {
                uncategorizedTransactionIds,
                matchedTransactions,
                trx,
            });
        });
    }
};
exports.MatchBankTransactions = MatchBankTransactions;
exports.MatchBankTransactions = MatchBankTransactions = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(UncategorizedBankTransaction_1.UncategorizedBankTransaction.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2,
        MatchTransactionsTypes_1.MatchTransactionsTypes, Function])
], MatchBankTransactions);
//# sourceMappingURL=MatchTransactions.js.map