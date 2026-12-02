"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomerGLEntries = void 0;
const common_1 = require("@nestjs/common");
const Account_1 = require("../../interfaces/Account");
const Ledger_1 = require("../Ledger/Ledger");
const AccountingBasis_1 = require("../../common/types/AccountingBasis");
let CustomerGLEntries = class CustomerGLEntries {
    constructor() {
        this.getCustomerOpeningGLCommonEntry = (customer) => {
            return {
                exchangeRate: customer.openingBalanceExchangeRate,
                currencyCode: customer.currencyCode,
                transactionType: 'CustomerOpeningBalance',
                transactionId: customer.id,
                date: customer.openingBalanceAt,
                contactId: customer.id,
                credit: 0,
                debit: 0,
                branchId: customer.openingBalanceBranchId,
                basis: AccountingBasis_1.AccountingBasis.Accrual,
            };
        };
        this.getCustomerOpeningGLCreditEntry = (ARAccountId, customer) => {
            const commonEntry = this.getCustomerOpeningGLCommonEntry(customer);
            return {
                ...commonEntry,
                credit: 0,
                debit: customer.localOpeningBalance,
                accountId: ARAccountId,
                accountNormal: Account_1.AccountNormal.DEBIT,
                index: 1,
            };
        };
        this.getCustomerOpeningGLDebitEntry = (incomeAccountId, customer) => {
            const commonEntry = this.getCustomerOpeningGLCommonEntry(customer);
            return {
                ...commonEntry,
                credit: customer.localOpeningBalance,
                debit: 0,
                accountId: incomeAccountId,
                accountNormal: Account_1.AccountNormal.CREDIT,
                index: 2,
            };
        };
        this.getCustomerOpeningGLEntries = (ARAccountId, incomeAccountId, customer) => {
            const debitEntry = this.getCustomerOpeningGLDebitEntry(incomeAccountId, customer);
            const creditEntry = this.getCustomerOpeningGLCreditEntry(ARAccountId, customer);
            return [debitEntry, creditEntry];
        };
        this.getCustomerOpeningLedger = (ARAccountId, incomeAccountId, customer) => {
            const entries = this.getCustomerOpeningGLEntries(ARAccountId, incomeAccountId, customer);
            return new Ledger_1.Ledger(entries);
        };
    }
};
exports.CustomerGLEntries = CustomerGLEntries;
exports.CustomerGLEntries = CustomerGLEntries = __decorate([
    (0, common_1.Injectable)()
], CustomerGLEntries);
//# sourceMappingURL=CustomerGLEntries.js.map