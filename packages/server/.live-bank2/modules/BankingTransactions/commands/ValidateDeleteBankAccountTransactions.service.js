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
exports.ValidateDeleteBankAccountTransactions = void 0;
const common_1 = require("@nestjs/common");
const constants_1 = require("../constants");
const ServiceError_1 = require("../../Items/ServiceError");
const BankTransactionLine_1 = require("../models/BankTransactionLine");
let ValidateDeleteBankAccountTransactions = class ValidateDeleteBankAccountTransactions {
    constructor(bankTransactionLineModel) {
        this.bankTransactionLineModel = bankTransactionLineModel;
        this.validateAccountHasNoCashflowEntries = async (accountId) => {
            const associatedLines = await this.bankTransactionLineModel()
                .query()
                .where('creditAccountId', accountId)
                .orWhere('cashflowAccountId', accountId);
            if (associatedLines.length > 0) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.ACCOUNT_HAS_ASSOCIATED_TRANSACTIONS);
            }
        };
    }
};
exports.ValidateDeleteBankAccountTransactions = ValidateDeleteBankAccountTransactions;
exports.ValidateDeleteBankAccountTransactions = ValidateDeleteBankAccountTransactions = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(BankTransactionLine_1.BankTransactionLine.name)),
    __metadata("design:paramtypes", [Function])
], ValidateDeleteBankAccountTransactions);
//# sourceMappingURL=ValidateDeleteBankAccountTransactions.service.js.map