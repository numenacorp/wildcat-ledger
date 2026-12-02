"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BillLandedCostsBridge = void 0;
const common_1 = require("@nestjs/common");
let BillLandedCostsBridge = class BillLandedCostsBridge {
    constructor() {
        this.provider = null;
    }
    register(provider) {
        this.provider = provider;
    }
    async validateBillHasNoLandedCosts(billId, trx) {
        await this.provider?.validateBillHasNoLandedCosts(billId, trx);
    }
    async validateBillEntries(entries) {
        await this.provider?.validateBillEntries(entries);
    }
    validateBillEditEntries(oldEntries, newEntries) {
        this.provider?.validateBillEditEntries(oldEntries, newEntries);
    }
    async getItemAllocatedCosts(billId, trx) {
        return this.provider?.getItemAllocatedCosts(billId, trx) ?? [];
    }
    async getLandedCostLedgerEntries(billId, trx) {
        return this.provider?.getLandedCostLedgerEntries(billId, trx) ?? [];
    }
};
exports.BillLandedCostsBridge = BillLandedCostsBridge;
exports.BillLandedCostsBridge = BillLandedCostsBridge = __decorate([
    (0, common_1.Injectable)()
], BillLandedCostsBridge);
//# sourceMappingURL=BillLandedCostsBridge.js.map