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
exports.RecognizedTransactionsApplication = void 0;
const common_1 = require("@nestjs/common");
const GetRecongizedTransactions_1 = require("./GetRecongizedTransactions");
const GetRecognizedTransaction_service_1 = require("./queries/GetRecognizedTransaction.service");
const RevertRecognizedTransactions_service_1 = require("./commands/RevertRecognizedTransactions.service");
let RecognizedTransactionsApplication = class RecognizedTransactionsApplication {
    constructor(getRecognizedTransactionsService, getRecognizedTransactionService, revertRecognizedTransactionsService) {
        this.getRecognizedTransactionsService = getRecognizedTransactionsService;
        this.getRecognizedTransactionService = getRecognizedTransactionService;
        this.revertRecognizedTransactionsService = revertRecognizedTransactionsService;
    }
    getRecognizedTransactions(filter) {
        return this.getRecognizedTransactionsService.getRecognizedTranactions(filter);
    }
    getRecognizedTransaction(recognizedTransactionId) {
        return this.getRecognizedTransactionService.getRecognizedTransaction(recognizedTransactionId);
    }
    revertRecognizedTransactions(ruleId, transactionsCriteria, trx) {
        return this.revertRecognizedTransactionsService.revertRecognizedTransactions(ruleId, transactionsCriteria, trx);
    }
};
exports.RecognizedTransactionsApplication = RecognizedTransactionsApplication;
exports.RecognizedTransactionsApplication = RecognizedTransactionsApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [GetRecongizedTransactions_1.GetRecognizedTransactionsService,
        GetRecognizedTransaction_service_1.GetRecognizedTransactionService,
        RevertRecognizedTransactions_service_1.RevertRecognizedTransactionsService])
], RecognizedTransactionsApplication);
//# sourceMappingURL=RecognizedTransactions.application.js.map