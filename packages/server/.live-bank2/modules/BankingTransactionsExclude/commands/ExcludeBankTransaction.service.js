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
exports.ExcludeBankTransactionService = void 0;
const common_1 = require("@nestjs/common");
const UncategorizedBankTransaction_1 = require("../../BankingTransactions/models/UncategorizedBankTransaction");
const utils_1 = require("./utils");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
let ExcludeBankTransactionService = class ExcludeBankTransactionService {
    constructor(uncategorizedBankTransactionModel, uow, eventEmitter) {
        this.uncategorizedBankTransactionModel = uncategorizedBankTransactionModel;
        this.uow = uow;
        this.eventEmitter = eventEmitter;
    }
    async excludeBankTransaction(uncategorizedTransactionId) {
        const oldUncategorizedTransaction = await this.uncategorizedBankTransactionModel()
            .query()
            .findById(uncategorizedTransactionId)
            .throwIfNotFound();
        (0, utils_1.validateTransactionNotExcluded)(oldUncategorizedTransaction);
        (0, utils_1.validateTransactionNotCategorized)(oldUncategorizedTransaction);
        return this.uow.withTransaction(async (trx) => {
            await this.eventEmitter.emitAsync(events_1.events.bankTransactions.onExcluding, {
                uncategorizedTransactionId,
                uncategorizedTransaction: oldUncategorizedTransaction,
                trx,
            });
            await this.uncategorizedBankTransactionModel()
                .query(trx)
                .findById(uncategorizedTransactionId)
                .patch({
                excludedAt: new Date(),
            });
            await this.eventEmitter.emitAsync(events_1.events.bankTransactions.onExcluded, {
                uncategorizedTransactionId,
                uncategorizedTransaction: oldUncategorizedTransaction,
                trx,
            });
        });
    }
};
exports.ExcludeBankTransactionService = ExcludeBankTransactionService;
exports.ExcludeBankTransactionService = ExcludeBankTransactionService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(UncategorizedBankTransaction_1.UncategorizedBankTransaction.name)),
    __metadata("design:paramtypes", [Function, UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2])
], ExcludeBankTransactionService);
//# sourceMappingURL=ExcludeBankTransaction.service.js.map