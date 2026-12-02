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
exports.BillPaymentBillSync = void 0;
const common_1 = require("@nestjs/common");
const Bill_1 = require("../../Bills/models/Bill");
const entries_amount_diff_1 = require("../../../utils/entries-amount-diff");
let BillPaymentBillSync = class BillPaymentBillSync {
    constructor(bill) {
        this.bill = bill;
    }
    async saveChangeBillsPaymentAmount(paymentMadeEntries, oldPaymentMadeEntries, trx) {
        const opers = [];
        const diffEntries = (0, entries_amount_diff_1.entriesAmountDiff)(paymentMadeEntries, oldPaymentMadeEntries, 'paymentAmount', 'billId');
        diffEntries.forEach((diffEntry) => {
            if (diffEntry.paymentAmount === 0) {
                return;
            }
            const oper = this.bill().changePaymentAmount(diffEntry.billId, diffEntry.paymentAmount, trx);
            opers.push(oper);
        });
        await Promise.all(opers);
    }
};
exports.BillPaymentBillSync = BillPaymentBillSync;
exports.BillPaymentBillSync = BillPaymentBillSync = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Bill_1.Bill.name)),
    __metadata("design:paramtypes", [Function])
], BillPaymentBillSync);
//# sourceMappingURL=BillPaymentBillSync.service.js.map