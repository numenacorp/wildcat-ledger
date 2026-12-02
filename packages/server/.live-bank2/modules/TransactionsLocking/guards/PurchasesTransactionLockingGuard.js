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
exports.PurchasesTransactionLockingGuard = void 0;
const common_1 = require("@nestjs/common");
const TransactionsLocking_types_1 = require("../types/TransactionsLocking.types");
const TransactionsLockingGuard_1 = require("./TransactionsLockingGuard");
let PurchasesTransactionLockingGuard = class PurchasesTransactionLockingGuard {
    constructor(transactionLockingGuardService) {
        this.transactionLockingGuardService = transactionLockingGuardService;
        this.transactionLockingGuard = async (transactionDate) => {
            await this.transactionLockingGuardService.transactionsLockingGuard(transactionDate, TransactionsLocking_types_1.TransactionsLockingGroup.Purchases);
        };
    }
};
exports.PurchasesTransactionLockingGuard = PurchasesTransactionLockingGuard;
exports.PurchasesTransactionLockingGuard = PurchasesTransactionLockingGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [TransactionsLockingGuard_1.TransactionsLockingGuard])
], PurchasesTransactionLockingGuard);
//# sourceMappingURL=PurchasesTransactionLockingGuard.js.map