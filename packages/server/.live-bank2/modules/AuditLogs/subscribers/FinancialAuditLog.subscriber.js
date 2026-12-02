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
exports.FinancialAuditLogSubscriber = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const Roles_types_1 = require("../../Roles/Roles.types");
const AuditLog_service_1 = require("../AuditLog.service");
let FinancialAuditLogSubscriber = class FinancialAuditLogSubscriber {
    constructor(auditLog) {
        this.auditLog = auditLog;
    }
    async write(trx, action, subject, subjectId, metadata) {
        await this.auditLog.record({ trx, action, subject, subjectId, metadata });
    }
    async onBillCreated({ bill, trx }) {
        await this.write(trx, 'created', Roles_types_1.AbilitySubject.Bill, bill.id, {
            billNumber: bill.billNumber,
            amount: bill.amount,
            currencyCode: bill.currencyCode,
        });
    }
    async onBillEdited({ bill, trx }) {
        await this.write(trx, 'edited', Roles_types_1.AbilitySubject.Bill, bill.id, {
            billNumber: bill.billNumber,
            amount: bill.amount,
            currencyCode: bill.currencyCode,
        });
    }
    async onBillDeleted({ billId, oldBill, trx }) {
        await this.write(trx, 'deleted', Roles_types_1.AbilitySubject.Bill, billId, {
            billNumber: oldBill.billNumber,
        });
    }
    async onBillOpened({ bill, trx }) {
        await this.write(trx, 'opened', Roles_types_1.AbilitySubject.Bill, bill.id, {
            billNumber: bill.billNumber,
        });
    }
    async onSaleInvoiceCreated({ saleInvoice, trx }) {
        await this.write(trx, 'created', Roles_types_1.AbilitySubject.SaleInvoice, saleInvoice.id, {
            invoiceNumber: saleInvoice.invoiceNo,
            balance: saleInvoice.balance,
            currencyCode: saleInvoice.currencyCode,
        });
    }
    async onSaleInvoiceEdited({ saleInvoice, trx }) {
        await this.write(trx, 'edited', Roles_types_1.AbilitySubject.SaleInvoice, saleInvoice.id, {
            invoiceNumber: saleInvoice.invoiceNo,
            balance: saleInvoice.balance,
            currencyCode: saleInvoice.currencyCode,
        });
    }
    async onSaleInvoiceDeleted({ saleInvoiceId, oldSaleInvoice, trx, }) {
        await this.write(trx, 'deleted', Roles_types_1.AbilitySubject.SaleInvoice, saleInvoiceId, { invoiceNumber: oldSaleInvoice.invoiceNo });
    }
    async onSaleInvoiceDelivered({ saleInvoice, trx, }) {
        await this.write(trx, 'delivered', Roles_types_1.AbilitySubject.SaleInvoice, saleInvoice.id, {
            invoiceNumber: saleInvoice.invoiceNo,
        });
    }
    async onSaleInvoiceWrittenoff({ saleInvoice, trx, }) {
        await this.write(trx, 'writtenoff', Roles_types_1.AbilitySubject.SaleInvoice, saleInvoice.id, {
            invoiceNumber: saleInvoice.invoiceNo,
        });
    }
    async onSaleInvoiceWrittenoffCanceled({ saleInvoice, trx, }) {
        await this.write(trx, 'writtenoff_canceled', Roles_types_1.AbilitySubject.SaleInvoice, saleInvoice.id, { invoiceNumber: saleInvoice.invoiceNo });
    }
    async onSaleReceiptCreated({ saleReceipt, trx }) {
        await this.write(trx, 'created', Roles_types_1.AbilitySubject.SaleReceipt, saleReceipt.id, {
            receiptNumber: saleReceipt.receiptNumber,
            amount: saleReceipt.total,
            currencyCode: saleReceipt.currencyCode,
        });
    }
    async onSaleReceiptEdited({ saleReceipt, trx }) {
        await this.write(trx, 'edited', Roles_types_1.AbilitySubject.SaleReceipt, saleReceipt.id, {
            receiptNumber: saleReceipt.receiptNumber,
            amount: saleReceipt.total,
            currencyCode: saleReceipt.currencyCode,
        });
    }
    async onSaleReceiptDeleted({ saleReceiptId, oldSaleReceipt, trx, }) {
        await this.write(trx, 'deleted', Roles_types_1.AbilitySubject.SaleReceipt, saleReceiptId, { receiptNumber: oldSaleReceipt.receiptNumber });
    }
    async onPaymentReceivedCreated({ paymentReceive, trx, }) {
        await this.write(trx, 'created', Roles_types_1.AbilitySubject.PaymentReceive, paymentReceive.id, {
            paymentReceiveNo: paymentReceive.paymentReceiveNo,
            amount: paymentReceive.amount,
            currencyCode: paymentReceive.currencyCode,
        });
    }
    async onPaymentReceivedEdited({ paymentReceive, trx, }) {
        await this.write(trx, 'edited', Roles_types_1.AbilitySubject.PaymentReceive, paymentReceive.id, {
            paymentReceiveNo: paymentReceive.paymentReceiveNo,
            amount: paymentReceive.amount,
        });
    }
    async onPaymentReceivedDeleted({ paymentReceiveId, oldPaymentReceive, trx, }) {
        await this.write(trx, 'deleted', Roles_types_1.AbilitySubject.PaymentReceive, paymentReceiveId, { paymentReceiveNo: oldPaymentReceive.paymentReceiveNo });
    }
    async onBillPaymentCreated({ billPayment, trx, }) {
        await this.write(trx, 'created', Roles_types_1.AbilitySubject.PaymentMade, billPayment.id, {
            paymentNumber: billPayment.paymentNumber,
            amount: billPayment.amount,
            currencyCode: billPayment.currencyCode,
        });
    }
    async onBillPaymentEdited({ billPayment, trx, }) {
        await this.write(trx, 'edited', Roles_types_1.AbilitySubject.PaymentMade, billPayment.id, {
            paymentNumber: billPayment.paymentNumber,
            amount: billPayment.amount,
        });
    }
    async onBillPaymentDeleted({ billPaymentId, oldBillPayment, trx, }) {
        await this.write(trx, 'deleted', Roles_types_1.AbilitySubject.PaymentMade, billPaymentId, { paymentNumber: oldBillPayment.paymentNumber });
    }
    async onExpenseCreated({ expense, expenseId, trx }) {
        await this.write(trx, 'created', Roles_types_1.AbilitySubject.Expense, expenseId, {
            amount: expense.totalAmount,
            currencyCode: expense.currencyCode,
        });
    }
    async onExpenseEdited({ expense, expenseId, trx }) {
        await this.write(trx, 'edited', Roles_types_1.AbilitySubject.Expense, expenseId, {
            amount: expense.totalAmount,
            currencyCode: expense.currencyCode,
        });
    }
    async onExpenseDeleted({ expenseId, oldExpense, trx, }) {
        await this.write(trx, 'deleted', Roles_types_1.AbilitySubject.Expense, expenseId, {
            amount: oldExpense.totalAmount,
        });
    }
    async onExpensePublished({ expense, expenseId, trx, }) {
        await this.write(trx, 'published', Roles_types_1.AbilitySubject.Expense, expenseId, {
            amount: expense.totalAmount,
            currencyCode: expense.currencyCode,
        });
    }
    async onCreditNoteCreated({ creditNote, trx }) {
        await this.write(trx, 'created', Roles_types_1.AbilitySubject.CreditNote, creditNote.id, {
            creditNoteNumber: creditNote.creditNoteNumber,
            amount: creditNote.total,
            currencyCode: creditNote.currencyCode,
        });
    }
    async onCreditNoteEdited({ creditNote, trx }) {
        await this.write(trx, 'edited', Roles_types_1.AbilitySubject.CreditNote, creditNote.id, {
            creditNoteNumber: creditNote.creditNoteNumber,
            amount: creditNote.total,
        });
    }
    async onCreditNoteDeleted({ creditNoteId, oldCreditNote, trx, }) {
        await this.write(trx, 'deleted', Roles_types_1.AbilitySubject.CreditNote, creditNoteId, {
            creditNoteNumber: oldCreditNote.creditNoteNumber,
        });
    }
    async onCreditNoteOpened({ creditNote, trx }) {
        await this.write(trx, 'opened', Roles_types_1.AbilitySubject.CreditNote, creditNote.id, {
            creditNoteNumber: creditNote.creditNoteNumber,
        });
    }
    async onCreditNoteRefundCreated({ trx, refundCreditNote, creditNote, }) {
        await this.write(trx, 'refund_created', 'CreditNoteRefund', refundCreditNote.id, {
            creditNoteId: creditNote.id,
            amount: refundCreditNote.amount,
        });
    }
    async onVendorCreditCreated({ vendorCredit, trx, }) {
        await this.write(trx, 'created', Roles_types_1.AbilitySubject.VendorCredit, vendorCredit.id, {
            vendorCreditNumber: vendorCredit.vendorCreditNumber,
            total: vendorCredit.total,
            currencyCode: vendorCredit.currencyCode,
        });
    }
    async onVendorCreditEdited({ vendorCredit, trx, }) {
        await this.write(trx, 'edited', Roles_types_1.AbilitySubject.VendorCredit, vendorCredit.id, {
            vendorCreditNumber: vendorCredit.vendorCreditNumber,
            total: vendorCredit.total,
        });
    }
    async onVendorCreditDeleted({ vendorCreditId, oldVendorCredit, trx, }) {
        await this.write(trx, 'deleted', Roles_types_1.AbilitySubject.VendorCredit, vendorCreditId, { vendorCreditNumber: oldVendorCredit.vendorCreditNumber });
    }
    async onVendorCreditOpened({ vendorCredit, vendorCreditId, trx, }) {
        await this.write(trx, 'opened', Roles_types_1.AbilitySubject.VendorCredit, vendorCreditId, {
            vendorCreditNumber: vendorCredit.vendorCreditNumber,
        });
    }
    async onVendorCreditRefundCreated({ trx, refundVendorCredit, vendorCredit, }) {
        await this.write(trx, 'refund_created', 'VendorCreditRefund', refundVendorCredit.id, { vendorCreditId: vendorCredit.id, amount: refundVendorCredit.amount });
    }
    async onManualJournalCreated({ manualJournal, trx, }) {
        await this.write(trx, 'created', Roles_types_1.AbilitySubject.ManualJournal, manualJournal.id, {
            journalNumber: manualJournal.journalNumber,
            amount: manualJournal.amount,
            currencyCode: manualJournal.currencyCode,
        });
    }
    async onManualJournalEdited({ manualJournal, trx, }) {
        await this.write(trx, 'edited', Roles_types_1.AbilitySubject.ManualJournal, manualJournal.id, {
            journalNumber: manualJournal.journalNumber,
            amount: manualJournal.amount,
        });
    }
    async onManualJournalDeleted({ manualJournalId, trx, }) {
        await this.write(trx, 'deleted', Roles_types_1.AbilitySubject.ManualJournal, manualJournalId, {});
    }
    async onManualJournalPublished({ manualJournal, trx, }) {
        await this.write(trx, 'published', Roles_types_1.AbilitySubject.ManualJournal, manualJournal.id, { journalNumber: manualJournal.journalNumber });
    }
    async onCashflowCreated({ cashflowTransaction, trx, }) {
        await this.write(trx, 'created', Roles_types_1.AbilitySubject.Cashflow, cashflowTransaction.id, {
            amount: cashflowTransaction.amount,
            currencyCode: cashflowTransaction.currencyCode,
        });
    }
    async onCashflowDeleted({ cashflowTransactionId, trx, }) {
        await this.write(trx, 'deleted', Roles_types_1.AbilitySubject.Cashflow, cashflowTransactionId, {});
    }
    async onCashflowCategorized({ cashflowTransaction, trx, }) {
        await this.write(trx, 'categorized', Roles_types_1.AbilitySubject.Cashflow, cashflowTransaction.id, { amount: cashflowTransaction.amount });
    }
    async onAccountCreated({ account, accountId, trx, }) {
        await this.write(trx, 'created', Roles_types_1.AbilitySubject.Account, accountId, {
            name: account.name,
            code: account.code,
        });
    }
    async onAccountDeleted({ accountId, oldAccount, trx, }) {
        await this.write(trx, 'deleted', Roles_types_1.AbilitySubject.Account, accountId, {
            name: oldAccount.name,
            code: oldAccount.code,
        });
    }
    async onAccountActivated({ accountId, trx }) {
        await this.write(trx, 'activated', Roles_types_1.AbilitySubject.Account, accountId, {});
    }
    async onInventoryAdjustmentCreated({ inventoryAdjustment, inventoryAdjustmentId, trx, }) {
        await this.write(trx, 'created', Roles_types_1.AbilitySubject.InventoryAdjustment, inventoryAdjustmentId, { reason: inventoryAdjustment.reason });
    }
    async onInventoryAdjustmentPublished({ inventoryAdjustment, inventoryAdjustmentId, trx, }) {
        await this.write(trx, 'published', Roles_types_1.AbilitySubject.InventoryAdjustment, inventoryAdjustmentId, { reason: inventoryAdjustment.reason });
    }
    async onInventoryAdjustmentDeleted({ inventoryAdjustmentId, trx, }) {
        await this.write(trx, 'deleted', Roles_types_1.AbilitySubject.InventoryAdjustment, inventoryAdjustmentId, {});
    }
    async onWarehouseTransferCreated({ warehouseTransfer, trx, }) {
        await this.write(trx, 'created', 'WarehouseTransfer', warehouseTransfer.id, {
            transactionNumber: warehouseTransfer
                .transactionNumber,
        });
    }
    async onWarehouseTransferEdited({ warehouseTransfer, trx, }) {
        await this.write(trx, 'edited', 'WarehouseTransfer', warehouseTransfer.id, {
            transactionNumber: warehouseTransfer
                .transactionNumber,
        });
    }
    async onWarehouseTransferDeleted({ oldWarehouseTransfer, trx, }) {
        await this.write(trx, 'deleted', 'WarehouseTransfer', oldWarehouseTransfer.id, {});
    }
    async onWarehouseTransferInitiated({ warehouseTransfer, trx, }) {
        await this.write(trx, 'initiated', 'WarehouseTransfer', warehouseTransfer.id, {
            transactionNumber: warehouseTransfer
                .transactionNumber,
        });
    }
    async onWarehouseTransferTransferred({ warehouseTransfer, trx, }) {
        await this.write(trx, 'transferred', 'WarehouseTransfer', warehouseTransfer.id, {
            transactionNumber: warehouseTransfer
                .transactionNumber,
        });
    }
    async onTransactionsLockingChanged(payload) {
        const meta = { module: payload.module };
        if ('transactionLockingDTO' in payload && payload.transactionLockingDTO) {
            meta.lockToDate = payload.transactionLockingDTO.lockToDate;
        }
        if ('cancelLockingDTO' in payload && payload.cancelLockingDTO) {
            meta.cancelReason = payload.cancelLockingDTO.reason;
        }
        await this.write(undefined, 'locking_changed', 'TransactionsLocking', null, meta);
    }
    async onSaleEstimateCreated({ saleEstimate, saleEstimateId, trx, }) {
        await this.write(trx, 'created', Roles_types_1.AbilitySubject.SaleEstimate, saleEstimate?.id ?? saleEstimateId, {
            estimateNumber: saleEstimate.estimateNumber,
            total: saleEstimate.total,
            currencyCode: saleEstimate.currencyCode,
        });
    }
    async onSaleEstimateEdited({ saleEstimate, estimateId, trx, }) {
        await this.write(trx, 'edited', Roles_types_1.AbilitySubject.SaleEstimate, estimateId, {
            estimateNumber: saleEstimate.estimateNumber,
            total: saleEstimate.total,
        });
    }
    async onSaleEstimateDeleted({ saleEstimateId, oldSaleEstimate, trx, }) {
        await this.write(trx, 'deleted', Roles_types_1.AbilitySubject.SaleEstimate, saleEstimateId, { estimateNumber: oldSaleEstimate.estimateNumber });
    }
};
exports.FinancialAuditLogSubscriber = FinancialAuditLogSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bill.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onBillCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bill.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onBillEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bill.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onBillDeleted", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bill.onOpened),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onBillOpened", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onSaleInvoiceCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onSaleInvoiceEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onSaleInvoiceDeleted", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onDelivered),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onSaleInvoiceDelivered", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onWrittenoff),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onSaleInvoiceWrittenoff", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onWrittenoffCanceled),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onSaleInvoiceWrittenoffCanceled", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleReceipt.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onSaleReceiptCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleReceipt.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onSaleReceiptEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleReceipt.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onSaleReceiptDeleted", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.paymentReceive.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onPaymentReceivedCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.paymentReceive.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onPaymentReceivedEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.paymentReceive.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onPaymentReceivedDeleted", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.billPayment.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onBillPaymentCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.billPayment.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onBillPaymentEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.billPayment.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onBillPaymentDeleted", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.expenses.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onExpenseCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.expenses.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onExpenseEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.expenses.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onExpenseDeleted", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.expenses.onPublished),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onExpensePublished", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.creditNote.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onCreditNoteCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.creditNote.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onCreditNoteEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.creditNote.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onCreditNoteDeleted", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.creditNote.onOpened),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onCreditNoteOpened", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.creditNote.onRefundCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onCreditNoteRefundCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.vendorCredit.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onVendorCreditCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.vendorCredit.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onVendorCreditEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.vendorCredit.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onVendorCreditDeleted", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.vendorCredit.onOpened),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onVendorCreditOpened", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.vendorCredit.onRefundCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onVendorCreditRefundCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.manualJournals.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onManualJournalCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.manualJournals.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onManualJournalEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.manualJournals.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onManualJournalDeleted", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.manualJournals.onPublished),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onManualJournalPublished", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.cashflow.onTransactionCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onCashflowCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.cashflow.onTransactionDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onCashflowDeleted", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.cashflow.onTransactionCategorized),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onCashflowCategorized", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.accounts.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onAccountCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.accounts.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onAccountDeleted", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.accounts.onActivated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onAccountActivated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.inventoryAdjustment.onQuickCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onInventoryAdjustmentCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.inventoryAdjustment.onPublished),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onInventoryAdjustmentPublished", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.inventoryAdjustment.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onInventoryAdjustmentDeleted", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.warehouseTransfer.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onWarehouseTransferCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.warehouseTransfer.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onWarehouseTransferEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.warehouseTransfer.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onWarehouseTransferDeleted", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.warehouseTransfer.onInitiated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onWarehouseTransferInitiated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.warehouseTransfer.onTransferred),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onWarehouseTransferTransferred", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.transactionsLocking.partialUnlocked),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onTransactionsLockingChanged", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleEstimate.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onSaleEstimateCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleEstimate.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onSaleEstimateEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleEstimate.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onSaleEstimateDeleted", null);
exports.FinancialAuditLogSubscriber = FinancialAuditLogSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [AuditLog_service_1.AuditLogService])
], FinancialAuditLogSubscriber);
//# sourceMappingURL=FinancialAuditLog.subscriber.js.map