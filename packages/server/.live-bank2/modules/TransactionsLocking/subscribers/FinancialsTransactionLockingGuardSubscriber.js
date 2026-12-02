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
exports.FinancialTransactionLockingGuardSubscriber = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const FinancialTransactionLockingGuard_1 = require("../guards/FinancialTransactionLockingGuard");
const events_1 = require("../../../common/events/events");
let FinancialTransactionLockingGuardSubscriber = class FinancialTransactionLockingGuardSubscriber {
    constructor(financialTransactionsLocking) {
        this.financialTransactionsLocking = financialTransactionsLocking;
    }
    async transactionsLockingGuardOnManualJournalCreating({ manualJournalDTO, }) {
        if (!manualJournalDTO.publish)
            return;
        await this.financialTransactionsLocking.transactionLockingGuard(manualJournalDTO.date);
    }
    async transactionsLockingGuardOnManualJournalDeleting({ oldManualJournal, }) {
        if (!oldManualJournal.isPublished)
            return;
        await this.financialTransactionsLocking.transactionLockingGuard(oldManualJournal.date);
    }
    async transactionsLockingGuardOnManualJournalEditing({ oldManualJournal, manualJournalDTO, }) {
        if (!oldManualJournal.isPublished && !manualJournalDTO.publish)
            return;
        await this.financialTransactionsLocking.transactionLockingGuard(oldManualJournal.date);
        await this.financialTransactionsLocking.transactionLockingGuard(manualJournalDTO.date);
    }
    async transactionsLockingGuardOnManualJournalPublishing({ oldManualJournal, }) {
        await this.financialTransactionsLocking.transactionLockingGuard(oldManualJournal.date);
    }
    async transactionsLockingGuardOnExpenseCreating({ expenseDTO, }) {
        if (!expenseDTO.publish)
            return;
        await this.financialTransactionsLocking.transactionLockingGuard(expenseDTO.paymentDate);
    }
    async transactionsLockingGuardOnExpenseDeleting({ oldExpense, }) {
        if (!oldExpense.isPublished)
            return;
        await this.financialTransactionsLocking.transactionLockingGuard(oldExpense.paymentDate);
    }
    async transactionsLockingGuardOnExpenseEditing({ oldExpense, expenseDTO, }) {
        if (!oldExpense.isPublished && !expenseDTO.publish)
            return;
        await this.financialTransactionsLocking.transactionLockingGuard(oldExpense.paymentDate);
        await this.financialTransactionsLocking.transactionLockingGuard(expenseDTO.paymentDate);
    }
    async transactionsLockingGuardOnExpensePublishing({ oldExpense, }) {
        await this.financialTransactionsLocking.transactionLockingGuard(oldExpense.paymentDate);
    }
    async transactionsLockingGuardOnCashflowTransactionCreating({ newTransactionDTO, }) {
        if (!newTransactionDTO.publish)
            return;
        await this.financialTransactionsLocking.transactionLockingGuard(newTransactionDTO.date);
    }
    async transactionsLockingGuardOnCashflowTransactionDeleting({ oldCashflowTransaction, }) {
        if (!oldCashflowTransaction.isPublished)
            return;
        await this.financialTransactionsLocking.transactionLockingGuard(oldCashflowTransaction.date);
    }
};
exports.FinancialTransactionLockingGuardSubscriber = FinancialTransactionLockingGuardSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.manualJournals.onCreating, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialTransactionLockingGuardSubscriber.prototype, "transactionsLockingGuardOnManualJournalCreating", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.manualJournals.onDeleting, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialTransactionLockingGuardSubscriber.prototype, "transactionsLockingGuardOnManualJournalDeleting", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.manualJournals.onEditing, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialTransactionLockingGuardSubscriber.prototype, "transactionsLockingGuardOnManualJournalEditing", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.manualJournals.onPublishing, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialTransactionLockingGuardSubscriber.prototype, "transactionsLockingGuardOnManualJournalPublishing", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.expenses.onCreating, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialTransactionLockingGuardSubscriber.prototype, "transactionsLockingGuardOnExpenseCreating", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.expenses.onDeleting, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialTransactionLockingGuardSubscriber.prototype, "transactionsLockingGuardOnExpenseDeleting", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.expenses.onEditing, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialTransactionLockingGuardSubscriber.prototype, "transactionsLockingGuardOnExpenseEditing", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.expenses.onPublishing, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialTransactionLockingGuardSubscriber.prototype, "transactionsLockingGuardOnExpensePublishing", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.cashflow.onTransactionCreating, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialTransactionLockingGuardSubscriber.prototype, "transactionsLockingGuardOnCashflowTransactionCreating", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.cashflow.onTransactionDeleting, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialTransactionLockingGuardSubscriber.prototype, "transactionsLockingGuardOnCashflowTransactionDeleting", null);
exports.FinancialTransactionLockingGuardSubscriber = FinancialTransactionLockingGuardSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [FinancialTransactionLockingGuard_1.FinancialTransactionLocking])
], FinancialTransactionLockingGuardSubscriber);
//# sourceMappingURL=FinancialsTransactionLockingGuardSubscriber.js.map