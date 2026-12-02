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
exports.GetBankTransactionService = void 0;
const common_1 = require("@nestjs/common");
const constants_1 = require("../constants");
const BankTransaction_1 = require("../models/BankTransaction");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const ServiceError_1 = require("../../Items/ServiceError");
const BankTransactionTransformer_1 = require("./BankTransactionTransformer");
let GetBankTransactionService = class GetBankTransactionService {
    constructor(bankTransactionModel, transformer) {
        this.bankTransactionModel = bankTransactionModel;
        this.transformer = transformer;
    }
    async getBankTransaction(cashflowTransactionId) {
        const cashflowTransaction = await this.bankTransactionModel()
            .query()
            .findById(cashflowTransactionId)
            .withGraphFetched('entries.cashflowAccount')
            .withGraphFetched('entries.creditAccount')
            .withGraphFetched('transactions.account')
            .withGraphFetched('transactions.contact')
            .orderBy('date', 'DESC')
            .throwIfNotFound();
        this.throwErrorCashflowTransactionNotFound(cashflowTransaction);
        return this.transformer.transform(cashflowTransaction, new BankTransactionTransformer_1.BankTransactionTransformer());
    }
    throwErrorCashflowTransactionNotFound(bankTransaction) {
        if (!bankTransaction) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.CASHFLOW_TRANSACTION_NOT_FOUND);
        }
    }
};
exports.GetBankTransactionService = GetBankTransactionService;
exports.GetBankTransactionService = GetBankTransactionService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(BankTransaction_1.BankTransaction.name)),
    __metadata("design:paramtypes", [Function, TransformerInjectable_service_1.TransformerInjectable])
], GetBankTransactionService);
//# sourceMappingURL=GetBankTransaction.service.js.map