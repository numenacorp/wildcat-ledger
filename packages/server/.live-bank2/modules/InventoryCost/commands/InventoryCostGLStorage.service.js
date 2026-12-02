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
exports.InventoryCostGLStorage = void 0;
const common_1 = require("@nestjs/common");
const LedgerStorage_service_1 = require("../../Ledger/LedgerStorage.service");
const Ledger_1 = require("../../Ledger/Ledger");
const AccountTransaction_model_1 = require("../../Accounts/models/AccountTransaction.model");
let InventoryCostGLStorage = class InventoryCostGLStorage {
    constructor(ledgerStorage, accountTransactionModel) {
        this.ledgerStorage = ledgerStorage;
        this.accountTransactionModel = accountTransactionModel;
    }
    async revertInventoryCostGLEntries(startingDate, trx) {
        const transactions = await this.accountTransactionModel()
            .query()
            .where('costable', true)
            .modify('filterDateRange', startingDate)
            .withGraphFetched('account');
        const reversedLedger = Ledger_1.Ledger.fromTransactions(transactions).reverse();
        await this.ledgerStorage.delete(reversedLedger, trx);
    }
};
exports.InventoryCostGLStorage = InventoryCostGLStorage;
exports.InventoryCostGLStorage = InventoryCostGLStorage = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(AccountTransaction_model_1.AccountTransaction.name)),
    __metadata("design:paramtypes", [LedgerStorage_service_1.LedgerStorageService, Function])
], InventoryCostGLStorage);
//# sourceMappingURL=InventoryCostGLStorage.service.js.map