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
Object.defineProperty(exports, "__esModule", { value: true });
exports.PurchasesTransactionLockingGuardSubscriber = void 0;
const common_1 = require("@nestjs/common");
const events_1 = require("../../../common/events/events");
const PurchasesTransactionLockingGuard_1 = require("../guards/PurchasesTransactionLockingGuard");
const event_emitter_1 = require("@nestjs/event-emitter");
let PurchasesTransactionLockingGuardSubscriber = class PurchasesTransactionLockingGuardSubscriber {
    constructor(purchasesTransactionsLocking) {
        this.purchasesTransactionsLocking = purchasesTransactionsLocking;
    }
    async transactionLockingGuardOnPaymentEditing({ oldBillPayment, billPaymentDTO, }) {
        await this.purchasesTransactionsLocking.transactionLockingGuard(oldBillPayment.paymentDate);
        await this.purchasesTransactionsLocking.transactionLockingGuard(billPaymentDTO.paymentDate);
    }
    async transactionLockingGuardOnPaymentCreating({ billPaymentDTO, }) {
        await this.purchasesTransactionsLocking.transactionLockingGuard(billPaymentDTO.paymentDate);
    }
    async transactionLockingGuardOnPaymentDeleting({ oldBillPayment, }) {
        await this.purchasesTransactionsLocking.transactionLockingGuard(oldBillPayment.paymentDate);
    }
    async transactionLockingGuardOnBillCreating({ billDTO, }) {
        if (!billDTO.open)
            return;
        await this.purchasesTransactionsLocking.transactionLockingGuard(billDTO.billDate);
    }
    async transactionLockingGuardOnBillEditing({ oldBill, billDTO, }) {
        if (!oldBill.isOpen && !billDTO.open)
            return;
        await this.purchasesTransactionsLocking.transactionLockingGuard(oldBill.billDate);
        await this.purchasesTransactionsLocking.transactionLockingGuard(billDTO.billDate);
    }
    async transactionLockingGuardOnBillDeleting({ oldBill, }) {
        if (!oldBill.isOpen)
            return;
        await this.purchasesTransactionsLocking.transactionLockingGuard(oldBill.billDate);
    }
    async transactionLockingGuardOnVendorCreditCreating({ vendorCreditCreateDTO, }) {
        if (!vendorCreditCreateDTO.open)
            return;
        await this.purchasesTransactionsLocking.transactionLockingGuard(vendorCreditCreateDTO.vendorCreditDate);
    }
    async transactionLockingGuardOnVendorCreditDeleting({ oldVendorCredit, }) {
        if (!oldVendorCredit.isOpen)
            return;
        await this.purchasesTransactionsLocking.transactionLockingGuard(oldVendorCredit.vendorCreditDate);
    }
    async transactionLockingGuardOnVendorCreditEditing({ oldVendorCredit, vendorCreditDTO, }) {
        if (!oldVendorCredit.isPublished && !vendorCreditDTO.open)
            return;
        await this.purchasesTransactionsLocking.transactionLockingGuard(oldVendorCredit.vendorCreditDate);
        await this.purchasesTransactionsLocking.transactionLockingGuard(vendorCreditDTO.vendorCreditDate);
    }
    async transactionLockingGuardOnRefundVendorCredit({ refundVendorCreditDTO, }) {
        await this.purchasesTransactionsLocking.transactionLockingGuard(refundVendorCreditDTO.date);
    }
    async transactionLockingGuardOnRefundCreditDeleting({ oldRefundCredit, }) {
        await this.purchasesTransactionsLocking.transactionLockingGuard(oldRefundCredit.date);
    }
};
exports.PurchasesTransactionLockingGuardSubscriber = PurchasesTransactionLockingGuardSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.billPayment.onEditing, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PurchasesTransactionLockingGuardSubscriber.prototype, "transactionLockingGuardOnPaymentEditing", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.billPayment.onCreating, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PurchasesTransactionLockingGuardSubscriber.prototype, "transactionLockingGuardOnPaymentCreating", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.billPayment.onDeleting, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PurchasesTransactionLockingGuardSubscriber.prototype, "transactionLockingGuardOnPaymentDeleting", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bill.onCreating, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PurchasesTransactionLockingGuardSubscriber.prototype, "transactionLockingGuardOnBillCreating", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bill.onEditing, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PurchasesTransactionLockingGuardSubscriber.prototype, "transactionLockingGuardOnBillEditing", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bill.onDeleting, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PurchasesTransactionLockingGuardSubscriber.prototype, "transactionLockingGuardOnBillDeleting", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.vendorCredit.onCreating, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PurchasesTransactionLockingGuardSubscriber.prototype, "transactionLockingGuardOnVendorCreditCreating", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.vendorCredit.onDeleting, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PurchasesTransactionLockingGuardSubscriber.prototype, "transactionLockingGuardOnVendorCreditDeleting", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.vendorCredit.onEditing, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PurchasesTransactionLockingGuardSubscriber.prototype, "transactionLockingGuardOnVendorCreditEditing", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.vendorCredit.onRefundCreating, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PurchasesTransactionLockingGuardSubscriber.prototype, "transactionLockingGuardOnRefundVendorCredit", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.vendorCredit.onRefundDeleting, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PurchasesTransactionLockingGuardSubscriber.prototype, "transactionLockingGuardOnRefundCreditDeleting", null);
exports.PurchasesTransactionLockingGuardSubscriber = PurchasesTransactionLockingGuardSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [PurchasesTransactionLockingGuard_1.PurchasesTransactionLockingGuard])
], PurchasesTransactionLockingGuardSubscriber);
//# sourceMappingURL=PurchasesTransactionLockingGuardSubscriber.js.map