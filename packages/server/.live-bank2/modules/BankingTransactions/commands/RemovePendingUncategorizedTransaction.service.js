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
exports.RemovePendingUncategorizedTransaction = void 0;
const constants_1 = require("../constants");
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const UncategorizedBankTransaction_1 = require("../models/UncategorizedBankTransaction");
const ServiceError_1 = require("../../Items/ServiceError");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const events_1 = require("../../../common/events/events");
let RemovePendingUncategorizedTransaction = class RemovePendingUncategorizedTransaction {
    constructor(eventPublisher, uow, uncategorizedBankTransaction) {
        this.eventPublisher = eventPublisher;
        this.uow = uow;
        this.uncategorizedBankTransaction = uncategorizedBankTransaction;
    }
    async removePendingTransaction(uncategorizedTransactionId, trx) {
        const pendingTransaction = await this.uncategorizedBankTransaction()
            .query(trx)
            .findById(uncategorizedTransactionId)
            .throwIfNotFound();
        if (!pendingTransaction.isPending) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.TRANSACTION_NOT_PENDING);
        }
        return this.uow.withTransaction(async (trx) => {
            await this.eventPublisher.emitAsync(events_1.events.bankTransactions.onPendingRemoving, {
                uncategorizedTransactionId,
                pendingTransaction,
                trx,
            });
            await this.removeRecognizedTransaction(uncategorizedTransactionId, pendingTransaction, trx);
            await this.uncategorizedBankTransaction()
                .query(trx)
                .findById(uncategorizedTransactionId)
                .delete();
            await this.eventPublisher.emitAsync(events_1.events.bankTransactions.onPendingRemoved, {
                uncategorizedTransactionId,
                pendingTransaction,
                trx,
            });
        }, trx);
    }
    async removeRecognizedTransaction(uncategorizedTransactionId, pendingTransaction, trx) {
        if (!pendingTransaction.recognizedTransactionId) {
            return;
        }
        await this.uncategorizedBankTransaction()
            .query(trx)
            .findById(uncategorizedTransactionId)
            .patch({ recognizedTransactionId: null });
        await pendingTransaction
            .$relatedQuery('recognizedTransaction', trx)
            .delete();
    }
};
exports.RemovePendingUncategorizedTransaction = RemovePendingUncategorizedTransaction;
exports.RemovePendingUncategorizedTransaction = RemovePendingUncategorizedTransaction = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(UncategorizedBankTransaction_1.UncategorizedBankTransaction.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork, Function])
], RemovePendingUncategorizedTransaction);
//# sourceMappingURL=RemovePendingUncategorizedTransaction.service.js.map