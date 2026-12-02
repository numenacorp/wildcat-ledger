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
exports.ValidateTransactionMatched = void 0;
const types_1 = require("../types");
const common_1 = require("@nestjs/common");
const ServiceError_1 = require("../../Items/ServiceError");
const MatchedBankTransaction_1 = require("../models/MatchedBankTransaction");
let ValidateTransactionMatched = class ValidateTransactionMatched {
    constructor(matchedBankTransactionModel) {
        this.matchedBankTransactionModel = matchedBankTransactionModel;
    }
    async validateTransactionNoMatchLinking(referenceType, referenceId, trx) {
        const foundMatchedTransaction = await this.matchedBankTransactionModel()
            .query(trx)
            .findOne({
            referenceType,
            referenceId,
        });
        if (foundMatchedTransaction) {
            throw new ServiceError_1.ServiceError(types_1.ERRORS.CANNOT_DELETE_TRANSACTION_MATCHED);
        }
    }
};
exports.ValidateTransactionMatched = ValidateTransactionMatched;
exports.ValidateTransactionMatched = ValidateTransactionMatched = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(MatchedBankTransaction_1.MatchedBankTransaction.name)),
    __metadata("design:paramtypes", [Function])
], ValidateTransactionMatched);
//# sourceMappingURL=ValidateTransactionsMatched.service.js.map