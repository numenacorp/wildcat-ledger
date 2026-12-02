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
exports.DeleteCashflowTransaction = void 0;
const constants_1 = require("../constants");
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const BankTransaction_1 = require("../models/BankTransaction");
const BankTransactionLine_1 = require("../models/BankTransactionLine");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const ServiceError_1 = require("../../Items/ServiceError");
const events_1 = require("../../../common/events/events");
let DeleteCashflowTransaction = class DeleteCashflowTransaction {
    constructor(uow, eventEmitter, bankTransaction, bankTransactionLine) {
        this.uow = uow;
        this.eventEmitter = eventEmitter;
        this.bankTransaction = bankTransaction;
        this.bankTransactionLine = bankTransactionLine;
        this.deleteCashflowTransaction = async (cashflowTransactionId, trx) => {
            const oldCashflowTransaction = await this.bankTransaction()
                .query()
                .findById(cashflowTransactionId);
            this.throwErrorIfTransactionNotFound(oldCashflowTransaction);
            return this.uow.withTransaction(async (trx) => {
                await this.eventEmitter.emitAsync(events_1.events.cashflow.onTransactionDeleting, {
                    trx,
                    oldCashflowTransaction,
                });
                await this.bankTransactionLine()
                    .query(trx)
                    .where('cashflow_transaction_id', cashflowTransactionId)
                    .delete();
                await this.bankTransaction()
                    .query(trx)
                    .findById(cashflowTransactionId)
                    .delete();
                await this.eventEmitter.emitAsync(events_1.events.cashflow.onTransactionDeleted, {
                    trx,
                    cashflowTransactionId,
                    oldCashflowTransaction,
                });
                return oldCashflowTransaction;
            }, trx);
        };
    }
    throwErrorIfTransactionNotFound(transaction) {
        if (!transaction) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.CASHFLOW_TRANSACTION_NOT_FOUND);
        }
    }
};
exports.DeleteCashflowTransaction = DeleteCashflowTransaction;
exports.DeleteCashflowTransaction = DeleteCashflowTransaction = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(BankTransaction_1.BankTransaction.name)),
    __param(3, (0, common_1.Inject)(BankTransactionLine_1.BankTransactionLine.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2, Function, Function])
], DeleteCashflowTransaction);
//# sourceMappingURL=DeleteCashflowTransaction.service.js.map