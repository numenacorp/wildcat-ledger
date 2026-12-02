"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BillLandedCost = void 0;
const lodash_1 = require("lodash");
const common_1 = require("@nestjs/common");
let BillLandedCost = class BillLandedCost {
    constructor() {
        this.transformToLandedCost = (bill) => {
            const name = bill.billNumber || bill.referenceNo;
            return {
                id: bill.id,
                name,
                allocatedCostAmount: bill.allocatedCostAmount,
                amount: bill.landedCostAmount,
                unallocatedCostAmount: bill.unallocatedCostAmount,
                transactionType: 'Bill',
                currencyCode: bill.currencyCode,
                exchangeRate: bill.exchangeRate,
                ...(!(0, lodash_1.isEmpty)(bill.entries) && {
                    entries: bill.entries.map(this.transformToLandedCostEntry),
                }),
            };
        };
    }
    transformToLandedCostEntry(billEntry) {
        return {
            id: billEntry.id,
            name: billEntry.item.name,
            code: billEntry.item.code,
            amount: billEntry.amount,
            unallocatedCostAmount: billEntry.unallocatedCostAmount,
            allocatedCostAmount: billEntry.allocatedCostAmount,
            description: billEntry.description,
            costAccountId: billEntry.costAccountId || billEntry.item.costAccountId,
        };
    }
};
exports.BillLandedCost = BillLandedCost;
exports.BillLandedCost = BillLandedCost = __decorate([
    (0, common_1.Injectable)()
], BillLandedCost);
//# sourceMappingURL=BillLandedCost.service.js.map