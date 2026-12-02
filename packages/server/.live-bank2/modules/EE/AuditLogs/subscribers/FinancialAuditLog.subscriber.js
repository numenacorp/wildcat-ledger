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
const events_1 = require("../../../../common/events/events");
const Roles_types_1 = require("../../../Roles/Roles.types");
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
    async onAccountActivated({ accountId, activate, account, trx, }) {
        await this.write(trx, activate ? 'activated' : 'inactivated', Roles_types_1.AbilitySubject.Account, accountId, {
            name: account.name,
            code: account.code,
        });
    }
    async onContactActivated({ contactId, contact, }) {
        const subject = contact.contactService === 'vendor'
            ? Roles_types_1.AbilitySubject.Vendor
            : Roles_types_1.AbilitySubject.Customer;
        await this.write(null, 'activated', subject, contactId, {
            displayName: contact.displayName,
            email: contact.email,
        });
    }
    async onContactInactivated({ contactId, contact, }) {
        const subject = contact.contactService === 'vendor'
            ? Roles_types_1.AbilitySubject.Vendor
            : Roles_types_1.AbilitySubject.Customer;
        await this.write(null, 'inactivated', subject, contactId, {
            displayName: contact.displayName,
            email: contact.email,
        });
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
    async onItemCreated({ item, itemId, trx }) {
        await this.write(trx, 'created', Roles_types_1.AbilitySubject.Item, itemId, {
            name: item.name,
            code: item.code,
            type: item.type,
        });
    }
    async onItemEdited({ item, itemId, trx }) {
        await this.write(trx, 'edited', Roles_types_1.AbilitySubject.Item, itemId, {
            name: item.name,
            code: item.code,
            type: item.type,
        });
    }
    async onItemDeleted({ itemId, oldItem, trx }) {
        await this.write(trx, 'deleted', Roles_types_1.AbilitySubject.Item, itemId, {
            name: oldItem.name,
            code: oldItem.code,
            type: oldItem.type,
        });
    }
    async onItemActivated({ item, itemId, trx }) {
        await this.write(trx, 'activated', Roles_types_1.AbilitySubject.Item, itemId, {
            name: item.name,
            code: item.code,
            type: item.type,
        });
    }
    async onItemInactivated({ item, itemId, trx }) {
        await this.write(trx, 'inactivated', Roles_types_1.AbilitySubject.Item, itemId, {
            name: item.name,
            code: item.code,
            type: item.type,
        });
    }
    async onCustomerCreated({ customer, customerId, trx, }) {
        await this.write(trx, 'created', Roles_types_1.AbilitySubject.Customer, customerId, {
            displayName: customer.displayName,
            email: customer.email,
        });
    }
    async onCustomerEdited({ customer, customerId, trx, }) {
        await this.write(trx, 'edited', Roles_types_1.AbilitySubject.Customer, customerId, {
            displayName: customer.displayName,
            email: customer.email,
        });
    }
    async onCustomerDeleted({ customerId, oldCustomer, trx, }) {
        await this.write(trx, 'deleted', Roles_types_1.AbilitySubject.Customer, customerId, {
            displayName: oldCustomer.displayName,
            email: oldCustomer.email,
        });
    }
    async onVendorCreated({ vendor, vendorId, trx }) {
        await this.write(trx, 'created', Roles_types_1.AbilitySubject.Vendor, vendorId, {
            displayName: vendor.displayName,
            email: vendor.email,
        });
    }
    async onVendorEdited({ vendor, vendorId, trx }) {
        await this.write(trx, 'edited', Roles_types_1.AbilitySubject.Vendor, vendorId, {
            displayName: vendor.displayName,
            email: vendor.email,
        });
    }
    async onVendorDeleted({ vendorId, oldVendor, trx, }) {
        await this.write(trx, 'deleted', Roles_types_1.AbilitySubject.Vendor, vendorId, {
            displayName: oldVendor.displayName,
            email: oldVendor.email,
        });
    }
    async onRoleCreated({ role, trx }) {
        await this.write(trx, 'created', Roles_types_1.AbilitySubject.Role, role.id, {
            roleName: role.name,
        });
    }
    async onRoleEdited({ role, oldRole, trx }) {
        await this.write(trx, 'edited', Roles_types_1.AbilitySubject.Role, role.id, {
            roleName: role.name,
            oldRoleName: oldRole.name,
        });
    }
    async onRoleDeleted({ roleId, oldRole, trx }) {
        await this.write(trx, 'deleted', Roles_types_1.AbilitySubject.Role, roleId, {
            roleName: oldRole.name,
        });
    }
    async onTaxRateCreated({ taxRate, trx }) {
        await this.write(trx, 'created', Roles_types_1.AbilitySubject.TaxRate, taxRate.id, {
            name: taxRate.name,
            rate: taxRate.rate,
            code: taxRate.code,
        });
    }
    async onTaxRateEdited({ taxRate, oldTaxRate: _oldTaxRate, trx, }) {
        await this.write(trx, 'edited', Roles_types_1.AbilitySubject.TaxRate, taxRate.id, {
            name: taxRate.name,
            rate: taxRate.rate,
            code: taxRate.code,
        });
    }
    async onTaxRateDeleted({ oldTaxRate, trx }) {
        await this.write(trx, 'deleted', Roles_types_1.AbilitySubject.TaxRate, oldTaxRate.id, {
            name: oldTaxRate.name,
            rate: oldTaxRate.rate,
            code: oldTaxRate.code,
        });
    }
    async onTaxRateActivated({ taxRateId, trx }) {
        await this.write(trx, 'activated', Roles_types_1.AbilitySubject.TaxRate, taxRateId, {});
    }
    async onWarehouseCreated({ warehouse, warehouseDTO, trx, }) {
        await this.write(trx, 'created', Roles_types_1.AbilitySubject.Warehouse, warehouse.id, {
            code: warehouseDTO.code,
        });
    }
    async onWarehouseEdited({ warehouse, warehouseDTO, trx, }) {
        await this.write(trx, 'edited', Roles_types_1.AbilitySubject.Warehouse, warehouse.id, {
            code: warehouseDTO.code,
        });
    }
    async onWarehouseDeleted({ warehouseId, trx }) {
        await this.write(trx, 'deleted', Roles_types_1.AbilitySubject.Warehouse, warehouseId, {});
    }
    async onBranchActivated({ primaryBranch, trx }) {
        await this.write(trx, 'activated', Roles_types_1.AbilitySubject.Branch, primaryBranch.id, {
            name: primaryBranch.name,
            code: primaryBranch.code,
        });
    }
    async onBranchMarkedPrimary({ markedBranch, trx, }) {
        await this.write(trx, 'marked_primary', Roles_types_1.AbilitySubject.Branch, markedBranch.id, {
            name: markedBranch.name,
            code: markedBranch.code,
        });
    }
    async onItemCategoryCreated({ itemCategory, trx, }) {
        await this.write(trx, 'created', 'ItemCategory', itemCategory.id, {
            name: itemCategory.name,
            description: itemCategory.description,
        });
    }
    async onItemCategoryEdited({ oldItemCategory, trx, }) {
        await this.write(trx, 'edited', 'ItemCategory', oldItemCategory.id, {
            name: oldItemCategory.name,
            description: oldItemCategory.description,
        });
    }
    async onItemCategoryDeleted({ itemCategoryId, oldItemCategory, }) {
        await this.write(undefined, 'deleted', 'ItemCategory', itemCategoryId, {
            name: oldItemCategory.name,
        });
    }
    async onBankRuleCreated({ bankRule, trx }) {
        await this.write(trx, 'created', 'BankRule', bankRule.id, {
            name: bankRule.name,
            applyIfAccountId: bankRule.applyIfAccountId,
        });
    }
    async onBankRuleEdited({ bankRule, oldBankRule: _oldBankRule, trx, }) {
        await this.write(trx, 'edited', 'BankRule', bankRule.id, {
            name: bankRule.name,
            applyIfAccountId: bankRule.applyIfAccountId,
        });
    }
    async onBankRuleDeleted({ ruleId, trx }) {
        await this.write(trx, 'deleted', 'BankRule', ruleId, {});
    }
    async onUncategorizedTransactionCreated({ uncategorizedTransaction, trx, }) {
        await this.write(trx, 'created', 'UncategorizedTransaction', uncategorizedTransaction.id, {
            amount: uncategorizedTransaction.amount,
            currencyCode: uncategorizedTransaction.currencyCode,
            payee: uncategorizedTransaction.payee,
            description: uncategorizedTransaction.description,
            plaidTransactionId: uncategorizedTransaction.plaidTransactionId,
        });
    }
    async onPlaidTransactionsSynced({ plaidAccountId, batch, trx, }) {
        await this.write(trx, 'synced', 'PlaidTransactions', null, {
            plaidAccountId,
            batch,
        });
    }
    async onPlaidWebhookReceived({ plaidItemId, webhookType, webhookCode, }) {
        await this.write(undefined, 'webhook_received', 'PlaidWebhook', null, {
            plaidItemId,
            webhookType,
            webhookCode,
        });
    }
    async onBankTransactionExcluded({ uncategorizedTransactionId, uncategorizedTransaction, trx, }) {
        await this.write(trx, 'excluded', 'BankTransaction', uncategorizedTransactionId, {
            amount: uncategorizedTransaction?.amount,
            currencyCode: uncategorizedTransaction?.currencyCode,
            payee: uncategorizedTransaction?.payee,
            description: uncategorizedTransaction?.description,
            accountId: uncategorizedTransaction?.accountId,
        });
    }
    async onBankTransactionUnexcluded({ uncategorizedTransactionId, uncategorizedTransaction, trx, }) {
        await this.write(trx, 'unexcluded', 'BankTransaction', uncategorizedTransactionId, {
            amount: uncategorizedTransaction?.amount,
            currencyCode: uncategorizedTransaction?.currencyCode,
            payee: uncategorizedTransaction?.payee,
            description: uncategorizedTransaction?.description,
            accountId: uncategorizedTransaction?.accountId,
        });
    }
    async onPlaidItemCreated({ plaidItemId, plaidInstitutionId, }) {
        await this.write(undefined, 'linked', 'PlaidItem', null, {
            plaidItemId,
            plaidInstitutionId,
        });
    }
    async onBankAccountDisconnected({ bankAccountId, trx, }) {
        await this.write(trx, 'disconnected', 'BankAccount', bankAccountId, {
            bankAccountId,
        });
    }
    async onBankTransactionMatched({ uncategorizedTransactionIds, matchedTransactions, trx, }) {
        await this.write(trx, 'matched', 'BankTransaction', null, {
            uncategorizedTransactionIds,
            matchedTransactions,
            count: uncategorizedTransactionIds?.length,
        });
    }
    async onBankTransactionUnmatched({ uncategorizedTransactionId, trx, }) {
        await this.write(trx, 'unmatched', 'BankTransaction', uncategorizedTransactionId, { uncategorizedTransactionId });
    }
    async onPendingTransactionRemoved({ uncategorizedTransactionId, pendingTransaction, trx, }) {
        await this.write(trx, 'removed', 'UncategorizedTransaction', uncategorizedTransactionId, {
            amount: pendingTransaction?.amount,
            currencyCode: pendingTransaction?.currencyCode,
            payee: pendingTransaction?.payee,
            description: pendingTransaction?.description,
            accountId: pendingTransaction?.accountId,
        });
    }
    async onBankTransactionsRecognized({ ruleId, uncategorizedTransactionIds, recognizedCount, trx, }) {
        await this.write(trx, 'recognized', 'RecognizedTransaction', null, {
            ruleId,
            count: recognizedCount,
            uncategorizedTransactionIds,
        });
    }
    async onBankTransactionsReverted({ ruleId, uncategorizedTransactionIds, trx, }) {
        await this.write(trx, 'reverted', 'RecognizedTransaction', null, {
            ruleId,
            uncategorizedTransactionIds,
        });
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
    (0, event_emitter_1.OnEvent)(events_1.events.contacts.onActivated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onContactActivated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.contacts.onInactivated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onContactInactivated", null);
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
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.item.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onItemCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.item.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onItemEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.item.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onItemDeleted", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.item.onActivated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onItemActivated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.item.onInactivated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onItemInactivated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.customers.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onCustomerCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.customers.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onCustomerEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.customers.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onCustomerDeleted", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.vendors.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onVendorCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.vendors.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onVendorEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.vendors.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onVendorDeleted", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.roles.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onRoleCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.roles.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onRoleEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.roles.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onRoleDeleted", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.taxRates.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onTaxRateCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.taxRates.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onTaxRateEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.taxRates.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onTaxRateDeleted", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.taxRates.onActivated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onTaxRateActivated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.warehouse.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onWarehouseCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.warehouse.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onWarehouseEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.warehouse.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onWarehouseDeleted", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.branch.onActivated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onBranchActivated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.branch.onMarkedPrimary),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onBranchMarkedPrimary", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.itemCategory.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onItemCategoryCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.itemCategory.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onItemCategoryEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.itemCategory.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onItemCategoryDeleted", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bankRules.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onBankRuleCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bankRules.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onBankRuleEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bankRules.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onBankRuleDeleted", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.cashflow.onTransactionUncategorizedCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onUncategorizedTransactionCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.plaid.onTransactionsSynced),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onPlaidTransactionsSynced", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.plaid.onWebhookReceived),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onPlaidWebhookReceived", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bankTransactions.onExcluded),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onBankTransactionExcluded", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bankTransactions.onUnexcluded),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onBankTransactionUnexcluded", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.plaid.onItemCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onPlaidItemCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bankAccount.onDisconnected),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onBankAccountDisconnected", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bankMatch.onMatched),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onBankTransactionMatched", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bankMatch.onUnmatched),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onBankTransactionUnmatched", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bankTransactions.onPendingRemoved),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onPendingTransactionRemoved", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bankRecognize.onRecognized),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onBankTransactionsRecognized", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bankRecognize.onReverted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FinancialAuditLogSubscriber.prototype, "onBankTransactionsReverted", null);
exports.FinancialAuditLogSubscriber = FinancialAuditLogSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [AuditLog_service_1.AuditLogService])
], FinancialAuditLogSubscriber);
//# sourceMappingURL=FinancialAuditLog.subscriber.js.map