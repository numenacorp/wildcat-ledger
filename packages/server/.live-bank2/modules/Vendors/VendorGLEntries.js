"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VendorGLEntries = void 0;
const common_1 = require("@nestjs/common");
const Account_1 = require("../../interfaces/Account");
const Ledger_1 = require("../Ledger/Ledger");
const AccountingBasis_1 = require("../../common/types/AccountingBasis");
let VendorGLEntries = class VendorGLEntries {
    constructor() {
        this.getOpeningBalanceGLCommonEntry = (vendor) => {
            return {
                exchangeRate: vendor.openingBalanceExchangeRate,
                currencyCode: vendor.currencyCode,
                transactionType: 'VendorOpeningBalance',
                transactionId: vendor.id,
                date: vendor.openingBalanceAt,
                contactId: vendor.id,
                credit: 0,
                debit: 0,
                branchId: vendor.openingBalanceBranchId,
                basis: AccountingBasis_1.AccountingBasis.Accrual,
            };
        };
        this.getOpeningBalanceGLDebitEntry = (costAccountId, vendor) => {
            const commonEntry = this.getOpeningBalanceGLCommonEntry(vendor);
            return {
                ...commonEntry,
                accountId: costAccountId,
                accountNormal: Account_1.AccountNormal.DEBIT,
                debit: vendor.localOpeningBalance,
                credit: 0,
                index: 2,
            };
        };
        this.getOpeningBalanceGLCreditEntry = (APAccountId, vendor) => {
            const commonEntry = this.getOpeningBalanceGLCommonEntry(vendor);
            return {
                ...commonEntry,
                accountId: APAccountId,
                accountNormal: Account_1.AccountNormal.CREDIT,
                credit: vendor.localOpeningBalance,
                index: 1,
            };
        };
        this.getOpeningBalanceGLEntries = (APAccountId, costAccountId, vendor) => {
            const debitEntry = this.getOpeningBalanceGLDebitEntry(costAccountId, vendor);
            const creditEntry = this.getOpeningBalanceGLCreditEntry(APAccountId, vendor);
            return [debitEntry, creditEntry];
        };
        this.getOpeningBalanceLedger = (APAccountId, costAccountId, vendor) => {
            const entries = this.getOpeningBalanceGLEntries(APAccountId, costAccountId, vendor);
            return new Ledger_1.Ledger(entries);
        };
    }
};
exports.VendorGLEntries = VendorGLEntries;
exports.VendorGLEntries = VendorGLEntries = __decorate([
    (0, common_1.Injectable)()
], VendorGLEntries);
//# sourceMappingURL=VendorGLEntries.js.map