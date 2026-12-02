"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommandBankTransactionValidator = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const utils_1 = require("../utils");
const constants_1 = require("../constants");
const ServiceError_1 = require("../../Items/ServiceError");
let CommandBankTransactionValidator = class CommandBankTransactionValidator {
    constructor() {
        this.validateCreditAccountWithCashflowType = (creditAccount, cashflowTransactionType) => {
            const transactionTypeMeta = (0, utils_1.getCashflowTransactionType)(cashflowTransactionType);
            const noneCashflowAccount = !(0, lodash_1.includes)(transactionTypeMeta.creditType, creditAccount.accountType);
            if (noneCashflowAccount) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.CREDIT_ACCOUNTS_HAS_INVALID_TYPE);
            }
        };
        this.validateCashflowTransactionType = (transactionType) => {
            const transformedType = (0, lodash_1.upperFirst)((0, lodash_1.camelCase)(transactionType));
            const transactionTypeMeta = (0, utils_1.getCashflowTransactionType)(transformedType);
            if (!transactionTypeMeta) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.CASHFLOW_TRANSACTION_TYPE_INVALID);
            }
            return transformedType;
        };
    }
    validateTransactionShouldCategorized(cashflowTransaction) {
        if (!cashflowTransaction.uncategorize) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.TRANSACTION_ALREADY_CATEGORIZED);
        }
    }
    validateTransactionsShouldNotCategorized(cashflowTransactions) {
        const categorized = cashflowTransactions.filter((t) => t.categorized);
        if (categorized?.length > 0) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.TRANSACTION_ALREADY_CATEGORIZED, '', {
                ids: categorized.map((t) => t.id),
            });
        }
    }
    validateUncategorizeTransactionType(uncategorizeTransactions, transactionType) {
        const amount = (0, lodash_1.sumBy)(uncategorizeTransactions, 'amount');
        const isDepositTransaction = amount > 0;
        const isWithdrawalTransaction = amount <= 0;
        const type = (0, utils_1.getCashflowTransactionType)(transactionType);
        if ((type.direction === constants_1.CASHFLOW_DIRECTION.IN && isDepositTransaction) ||
            (type.direction === constants_1.CASHFLOW_DIRECTION.OUT && isWithdrawalTransaction)) {
            return;
        }
        throw new ServiceError_1.ServiceError(constants_1.ERRORS.UNCATEGORIZED_TRANSACTION_TYPE_INVALID);
    }
};
exports.CommandBankTransactionValidator = CommandBankTransactionValidator;
exports.CommandBankTransactionValidator = CommandBankTransactionValidator = __decorate([
    (0, common_1.Injectable)()
], CommandBankTransactionValidator);
//# sourceMappingURL=CommandCasflowValidator.service.js.map