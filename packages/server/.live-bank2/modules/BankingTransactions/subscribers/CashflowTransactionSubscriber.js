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
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankingTransactionGLEntriesSubscriber = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const BankTransactionAutoIncrement_service_1 = require("../commands/BankTransactionAutoIncrement.service");
const BankTransactionGLEntries_1 = require("../commands/BankTransactionGLEntries");
const events_1 = require("../../../common/events/events");
let BankingTransactionGLEntriesSubscriber = class BankingTransactionGLEntriesSubscriber {
    constructor(bankTransactionGLEntries, cashflowTransactionAutoIncrement) {
        this.bankTransactionGLEntries = bankTransactionGLEntries;
        this.cashflowTransactionAutoIncrement = cashflowTransactionAutoIncrement;
    }
    async writeJournalEntriesOnceTransactionCreated({ cashflowTransaction, trx, }) {
        if (!cashflowTransaction.isPublished)
            return;
        await this.bankTransactionGLEntries.writeJournalEntries(cashflowTransaction.id, trx);
    }
    async incrementTransactionNumberOnceTransactionCreated({}) {
        this.cashflowTransactionAutoIncrement.incrementNextTransactionNumber();
    }
    async revertGLEntriesOnceTransactionDeleted({ cashflowTransactionId, trx, }) {
        await this.bankTransactionGLEntries.revertJournalEntries(cashflowTransactionId, trx);
    }
};
exports.BankingTransactionGLEntriesSubscriber = BankingTransactionGLEntriesSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.cashflow.onTransactionCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BankingTransactionGLEntriesSubscriber.prototype, "writeJournalEntriesOnceTransactionCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.cashflow.onTransactionCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BankingTransactionGLEntriesSubscriber.prototype, "incrementTransactionNumberOnceTransactionCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.cashflow.onTransactionDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BankingTransactionGLEntriesSubscriber.prototype, "revertGLEntriesOnceTransactionDeleted", null);
exports.BankingTransactionGLEntriesSubscriber = BankingTransactionGLEntriesSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [BankTransactionGLEntries_1.BankTransactionGLEntriesService,
        BankTransactionAutoIncrement_service_1.BankTransactionAutoIncrement])
], BankingTransactionGLEntriesSubscriber);
//# sourceMappingURL=CashflowTransactionSubscriber.js.map