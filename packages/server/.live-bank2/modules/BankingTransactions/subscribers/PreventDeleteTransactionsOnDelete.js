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
exports.PreventDeleteTransactionOnDeleteSubscriber = void 0;
const events_1 = require("../../../common/events/events");
const constants_1 = require("../constants");
const event_emitter_1 = require("@nestjs/event-emitter");
const ServiceError_1 = require("../../Items/ServiceError");
const common_1 = require("@nestjs/common");
const UncategorizedBankTransaction_1 = require("../models/UncategorizedBankTransaction");
let PreventDeleteTransactionOnDeleteSubscriber = class PreventDeleteTransactionOnDeleteSubscriber {
    constructor(uncategorizedBankTransactionModel) {
        this.uncategorizedBankTransactionModel = uncategorizedBankTransactionModel;
    }
    async preventDeleteCashflowTransactionHasUncategorizedTransaction({ oldCashflowTransaction, trx, }) {
        if (oldCashflowTransaction.uncategorizedTransactionId) {
            const foundTransactions = await this.uncategorizedBankTransactionModel
                .query(trx)
                .where({
                categorized: true,
                categorizeRefId: oldCashflowTransaction.id,
                categorizeRefType: 'CashflowTransaction',
            });
            if (foundTransactions.length > 0) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.CANNOT_DELETE_TRANSACTION_CONVERTED_FROM_UNCATEGORIZED, 'Cannot delete cashflow transaction converted from uncategorized transaction.');
            }
        }
    }
};
exports.PreventDeleteTransactionOnDeleteSubscriber = PreventDeleteTransactionOnDeleteSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.cashflow.onTransactionDeleting),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PreventDeleteTransactionOnDeleteSubscriber.prototype, "preventDeleteCashflowTransactionHasUncategorizedTransaction", null);
exports.PreventDeleteTransactionOnDeleteSubscriber = PreventDeleteTransactionOnDeleteSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(UncategorizedBankTransaction_1.UncategorizedBankTransaction.name)),
    __metadata("design:paramtypes", [Object])
], PreventDeleteTransactionOnDeleteSubscriber);
//# sourceMappingURL=PreventDeleteTransactionsOnDelete.js.map