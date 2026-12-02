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
exports.CreateUncategorizedTransactionService = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const UncategorizedBankTransaction_1 = require("../../BankingTransactions/models/UncategorizedBankTransaction");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const events_1 = require("../../../common/events/events");
let CreateUncategorizedTransactionService = class CreateUncategorizedTransactionService {
    constructor(uow, eventPublisher, uncategorizedBankTransaction) {
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.uncategorizedBankTransaction = uncategorizedBankTransaction;
    }
    create(createUncategorizedTransactionDTO, trx) {
        return this.uow.withTransaction(async (trx) => {
            await this.eventPublisher.emitAsync(events_1.events.cashflow.onTransactionUncategorizedCreating, {
                createUncategorizedTransactionDTO,
                trx,
            });
            let uncategorizedTransaction;
            try {
                uncategorizedTransaction = await this.uncategorizedBankTransaction()
                    .query(trx)
                    .insertAndFetch({
                    ...createUncategorizedTransactionDTO,
                });
            }
            catch (error) {
                if (this.isDuplicatePlaidTransactionError(error, createUncategorizedTransactionDTO)) {
                    uncategorizedTransaction = await this.uncategorizedBankTransaction()
                        .query(trx)
                        .findOne({
                        plaidTransactionId: createUncategorizedTransactionDTO.plaidTransactionId,
                        accountId: createUncategorizedTransactionDTO.accountId,
                    })
                        .throwIfNotFound();
                }
                else {
                    throw error;
                }
            }
            await this.eventPublisher.emitAsync(events_1.events.cashflow.onTransactionUncategorizedCreated, {
                uncategorizedTransaction,
                createUncategorizedTransactionDTO,
                trx,
            });
            return uncategorizedTransaction;
        }, trx);
    }
    isDuplicatePlaidTransactionError(error, createDTO) {
        return (!!createDTO.plaidTransactionId &&
            error?.code === 'ER_DUP_ENTRY' &&
            error?.errno === 1062);
    }
};
exports.CreateUncategorizedTransactionService = CreateUncategorizedTransactionService;
exports.CreateUncategorizedTransactionService = CreateUncategorizedTransactionService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(UncategorizedBankTransaction_1.UncategorizedBankTransaction.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2, Function])
], CreateUncategorizedTransactionService);
//# sourceMappingURL=CreateUncategorizedTransaction.service.js.map