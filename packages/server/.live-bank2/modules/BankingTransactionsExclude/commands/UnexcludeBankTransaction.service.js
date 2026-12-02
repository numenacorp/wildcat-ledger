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
exports.UnexcludeBankTransactionService = void 0;
const utils_1 = require("./utils");
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const UncategorizedBankTransaction_1 = require("../../BankingTransactions/models/UncategorizedBankTransaction");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const events_1 = require("../../../common/events/events");
let UnexcludeBankTransactionService = class UnexcludeBankTransactionService {
    constructor(eventEmitter, uow, uncategorizedBankTransactionModel) {
        this.eventEmitter = eventEmitter;
        this.uow = uow;
        this.uncategorizedBankTransactionModel = uncategorizedBankTransactionModel;
    }
    async unexcludeBankTransaction(uncategorizedTransactionId) {
        const oldUncategorizedTransaction = await this.uncategorizedBankTransactionModel()
            .query()
            .findById(uncategorizedTransactionId)
            .throwIfNotFound();
        (0, utils_1.validateTransactionShouldBeExcluded)(oldUncategorizedTransaction);
        (0, utils_1.validateTransactionNotCategorized)(oldUncategorizedTransaction);
        return this.uow.withTransaction(async (trx) => {
            await this.eventEmitter.emitAsync(events_1.events.bankTransactions.onUnexcluding, {
                uncategorizedTransactionId,
                uncategorizedTransaction: oldUncategorizedTransaction,
                trx,
            });
            await this.uncategorizedBankTransactionModel()
                .query(trx)
                .findById(uncategorizedTransactionId)
                .patch({
                excludedAt: null,
            });
            await this.eventEmitter.emitAsync(events_1.events.bankTransactions.onUnexcluded, {
                uncategorizedTransactionId,
                uncategorizedTransaction: oldUncategorizedTransaction,
                trx,
            });
        });
    }
};
exports.UnexcludeBankTransactionService = UnexcludeBankTransactionService;
exports.UnexcludeBankTransactionService = UnexcludeBankTransactionService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(UncategorizedBankTransaction_1.UncategorizedBankTransaction.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork, Function])
], UnexcludeBankTransactionService);
//# sourceMappingURL=UnexcludeBankTransaction.service.js.map