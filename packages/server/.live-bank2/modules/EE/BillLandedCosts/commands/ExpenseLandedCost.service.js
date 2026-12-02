"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExpenseLandedCost = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
let ExpenseLandedCost = class ExpenseLandedCost {
    constructor() {
        this.transformToLandedCost = (expense) => {
            const name = 'EXP-100';
            return {
                id: expense.id,
                name,
                amount: expense.landedCostAmount,
                allocatedCostAmount: expense.allocatedCostAmount,
                unallocatedCostAmount: expense.unallocatedCostAmount,
                transactionType: 'Expense',
                currencyCode: expense.currencyCode,
                exchangeRate: expense.exchangeRate || 1,
                ...(!(0, lodash_1.isEmpty)(expense.categories) && {
                    entries: expense.categories.map(this.transformToLandedCostEntry),
                }),
            };
        };
        this.transformToLandedCostEntry = (expenseEntry) => {
            return {
                id: expenseEntry.id,
                name: expenseEntry.expenseAccount.name,
                code: expenseEntry.expenseAccount.code,
                amount: expenseEntry.amount,
                description: expenseEntry.description,
                allocatedCostAmount: expenseEntry.allocatedCostAmount,
                unallocatedCostAmount: expenseEntry.unallocatedCostAmount,
                costAccountId: expenseEntry.expenseAccount.id,
            };
        };
    }
};
exports.ExpenseLandedCost = ExpenseLandedCost;
exports.ExpenseLandedCost = ExpenseLandedCost = __decorate([
    (0, common_1.Injectable)()
], ExpenseLandedCost);
//# sourceMappingURL=ExpenseLandedCost.service.js.map