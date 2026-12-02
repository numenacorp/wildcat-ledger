"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommandExpenseValidator = void 0;
const lodash_1 = require("lodash");
const constants_1 = require("../constants");
const accounts_1 = require("../../../constants/accounts");
const common_1 = require("@nestjs/common");
const ServiceError_1 = require("../../Items/ServiceError");
let CommandExpenseValidator = class CommandExpenseValidator {
    constructor() {
        this.validateCategoriesNotEqualZero = (expenseDTO) => {
            const totalAmount = (0, lodash_1.sumBy)(expenseDTO.categories, 'amount') || 0;
            if (totalAmount <= 0) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.TOTAL_AMOUNT_EQUALS_ZERO);
            }
        };
        this.validateExpensesAccountsType = (expensesAccounts) => {
            const invalidExpenseAccounts = [];
            expensesAccounts.forEach((expenseAccount) => {
                if (!expenseAccount.isRootType(accounts_1.ACCOUNT_ROOT_TYPE.EXPENSE)) {
                    invalidExpenseAccounts.push(expenseAccount.id);
                }
            });
            if (invalidExpenseAccounts.length > 0) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.EXPENSES_ACCOUNT_HAS_INVALID_TYPE);
            }
        };
        this.validatePaymentAccountType = (paymentAccount) => {
            if (!paymentAccount.isAccountType(constants_1.SUPPORTED_EXPENSE_PAYMENT_ACCOUNT_TYPES)) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.PAYMENT_ACCOUNT_HAS_INVALID_TYPE);
            }
        };
    }
    validateExpensesAccountsExistance(expenseAccounts, DTOAccountsIds) {
        const storedExpenseAccountsIds = expenseAccounts.map((a) => a.id);
        const notStoredAccountsIds = (0, lodash_1.difference)(DTOAccountsIds, storedExpenseAccountsIds);
        if (notStoredAccountsIds.length > 0) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.SOME_ACCOUNTS_NOT_FOUND);
        }
    }
    async validateNoAssociatedLandedCost(_expenseId, _trx) {
    }
    validateExpenseIsNotPublished(expense) {
        if (expense.publishedAt) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.EXPENSE_ALREADY_PUBLISHED);
        }
    }
};
exports.CommandExpenseValidator = CommandExpenseValidator;
exports.CommandExpenseValidator = CommandExpenseValidator = __decorate([
    (0, common_1.Injectable)()
], CommandExpenseValidator);
//# sourceMappingURL=CommandExpenseValidator.service.js.map