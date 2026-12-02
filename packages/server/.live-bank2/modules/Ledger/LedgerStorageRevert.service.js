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
exports.LedgerRevertService = void 0;
const lodash_1 = require("lodash");
const common_1 = require("@nestjs/common");
const Ledger_1 = require("./Ledger");
const LedgerStorage_service_1 = require("./LedgerStorage.service");
const AccountTransaction_model_1 = require("../Accounts/models/AccountTransaction.model");
let LedgerRevertService = class LedgerRevertService {
    constructor(ledgerStorage, accountTransactionModel) {
        this.ledgerStorage = ledgerStorage;
        this.accountTransactionModel = accountTransactionModel;
        this.getTransactionsByReference = async (referenceId, referenceType) => {
            const transactions = await this.accountTransactionModel()
                .query()
                .whereIn('reference_type', (0, lodash_1.castArray)(referenceType))
                .whereIn('reference_id', (0, lodash_1.castArray)(referenceId))
                .withGraphFetched('account');
            return transactions;
        };
        this.revertGLEntries = async (referenceId, referenceType, trx) => {
            const transactions = await this.getTransactionsByReference(referenceId, referenceType);
            const ledger = Ledger_1.Ledger.fromTransactions(transactions);
            const reversedLedger = ledger.reverse();
            await this.ledgerStorage.commit(reversedLedger, trx);
        };
    }
};
exports.LedgerRevertService = LedgerRevertService;
exports.LedgerRevertService = LedgerRevertService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(AccountTransaction_model_1.AccountTransaction.name)),
    __metadata("design:paramtypes", [LedgerStorage_service_1.LedgerStorageService, Function])
], LedgerRevertService);
//# sourceMappingURL=LedgerStorageRevert.service.js.map