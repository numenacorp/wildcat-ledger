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
exports.ExpensesWriteGLSubscriber = void 0;
const ExpenseGLEntriesStorage_sevice_1 = require("./ExpenseGLEntriesStorage.sevice");
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
let ExpensesWriteGLSubscriber = class ExpensesWriteGLSubscriber {
    constructor(expenseGLEntries) {
        this.expenseGLEntries = expenseGLEntries;
    }
    async handleWriteGLEntriesOnceCreated({ expense, trx, }) {
        if (!expense.publishedAt)
            return;
        await this.expenseGLEntries.writeExpenseGLEntries(expense.id, trx);
    }
    async handleRewriteGLEntriesOnceEdited({ expenseId: _expenseId, expense, authorizedUser: _authorizedUser, trx, }) {
        if (!expense.publishedAt)
            return;
        await this.expenseGLEntries.rewriteExpenseGLEntries(expense.id, trx);
    }
    async handleRevertGLEntriesOnceDeleted({ expenseId, trx, }) {
        await this.expenseGLEntries.revertExpenseGLEntries(expenseId, trx);
    }
    async handleWriteGLEntriesOncePublished({ expense, trx, }) {
        if (!expense.publishedAt)
            return;
        await this.expenseGLEntries.rewriteExpenseGLEntries(expense.id, trx);
    }
};
exports.ExpensesWriteGLSubscriber = ExpensesWriteGLSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.expenses.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ExpensesWriteGLSubscriber.prototype, "handleWriteGLEntriesOnceCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.expenses.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ExpensesWriteGLSubscriber.prototype, "handleRewriteGLEntriesOnceEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.expenses.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ExpensesWriteGLSubscriber.prototype, "handleRevertGLEntriesOnceDeleted", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.expenses.onPublished),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ExpensesWriteGLSubscriber.prototype, "handleWriteGLEntriesOncePublished", null);
exports.ExpensesWriteGLSubscriber = ExpensesWriteGLSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ExpenseGLEntriesStorage_sevice_1.ExpenseGLEntriesStorageService])
], ExpensesWriteGLSubscriber);
//# sourceMappingURL=ExpenseGLEntries.subscriber.js.map