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
exports.ExpenseGLEntriesStorageService = void 0;
const common_1 = require("@nestjs/common");
const ExpenseGLEntries_service_1 = require("./ExpenseGLEntries.service");
const LedgerStorage_service_1 = require("../../Ledger/LedgerStorage.service");
let ExpenseGLEntriesStorageService = class ExpenseGLEntriesStorageService {
    constructor(expenseGLEntries, ledgerStorage) {
        this.expenseGLEntries = expenseGLEntries;
        this.ledgerStorage = ledgerStorage;
        this.writeExpenseGLEntries = async (expenseId, trx) => {
            const expenseLedger = await this.expenseGLEntries.getExpenseLedgerById(expenseId, trx);
            await this.ledgerStorage.commit(expenseLedger, trx);
        };
        this.revertExpenseGLEntries = async (expenseId, trx) => {
            await this.ledgerStorage.deleteByReference(expenseId, 'Expense', trx);
        };
        this.rewriteExpenseGLEntries = async (expenseId, trx) => {
            await this.revertExpenseGLEntries(expenseId, trx);
            await this.writeExpenseGLEntries(expenseId, trx);
        };
    }
};
exports.ExpenseGLEntriesStorageService = ExpenseGLEntriesStorageService;
exports.ExpenseGLEntriesStorageService = ExpenseGLEntriesStorageService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ExpenseGLEntries_service_1.ExpenseGLEntriesService,
        LedgerStorage_service_1.LedgerStorageService])
], ExpenseGLEntriesStorageService);
//# sourceMappingURL=ExpenseGLEntriesStorage.sevice.js.map