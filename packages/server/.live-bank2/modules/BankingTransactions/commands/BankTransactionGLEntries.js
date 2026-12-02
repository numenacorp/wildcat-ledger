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
exports.BankTransactionGLEntriesService = void 0;
const common_1 = require("@nestjs/common");
const LedgerStorage_service_1 = require("../../Ledger/LedgerStorage.service");
const BankTransaction_1 = require("../models/BankTransaction");
const BankTransactionGL_1 = require("./BankTransactionGL");
let BankTransactionGLEntriesService = class BankTransactionGLEntriesService {
    constructor(ledgerStorage, bankTransactionModel) {
        this.ledgerStorage = ledgerStorage;
        this.bankTransactionModel = bankTransactionModel;
        this.writeJournalEntries = async (cashflowTransactionId, trx) => {
            const transaction = await this.bankTransactionModel()
                .query(trx)
                .findById(cashflowTransactionId)
                .withGraphFetched('cashflowAccount')
                .withGraphFetched('creditAccount');
            const ledger = new BankTransactionGL_1.BankTransactionGL(transaction).getCashflowLedger();
            await this.ledgerStorage.commit(ledger, trx);
        };
        this.revertJournalEntries = async (cashflowTransactionId, trx) => {
            await this.ledgerStorage.deleteByReference(cashflowTransactionId, 'CashflowTransaction', trx);
        };
    }
};
exports.BankTransactionGLEntriesService = BankTransactionGLEntriesService;
exports.BankTransactionGLEntriesService = BankTransactionGLEntriesService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(BankTransaction_1.BankTransaction.name)),
    __metadata("design:paramtypes", [LedgerStorage_service_1.LedgerStorageService, Function])
], BankTransactionGLEntriesService);
//# sourceMappingURL=BankTransactionGLEntries.js.map