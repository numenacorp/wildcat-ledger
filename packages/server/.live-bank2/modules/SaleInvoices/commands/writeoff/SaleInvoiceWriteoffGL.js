"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SaleInvoiceWriteoffGL = void 0;
const Account_1 = require("../../../../interfaces/Account");
const Ledger_1 = require("../../../Ledger/Ledger");
const AccountingBasis_1 = require("../../../../common/types/AccountingBasis");
class SaleInvoiceWriteoffGL {
    constructor(saleInvoiceModel) {
        this.saleInvoiceModel = saleInvoiceModel;
    }
    setARAccountId(ARAccountId) {
        this.ARAccountId = ARAccountId;
        return this;
    }
    get invoiceWriteoffGLCommonEntry() {
        return {
            date: this.saleInvoiceModel.invoiceDate,
            currencyCode: this.saleInvoiceModel.currencyCode,
            exchangeRate: this.saleInvoiceModel.exchangeRate,
            transactionId: this.saleInvoiceModel.id,
            transactionType: 'InvoiceWriteOff',
            transactionNumber: this.saleInvoiceModel.invoiceNo,
            referenceNo: this.saleInvoiceModel.referenceNo,
            branchId: this.saleInvoiceModel.branchId,
            basis: AccountingBasis_1.AccountingBasis.Accrual,
        };
    }
    get invoiceWriteoffGLReceivableEntry() {
        const commontEntry = this.invoiceWriteoffGLCommonEntry;
        return {
            ...commontEntry,
            credit: this.saleInvoiceModel.writtenoffAmountLocal,
            accountId: this.ARAccountId,
            contactId: this.saleInvoiceModel.customerId,
            debit: 0,
            index: 1,
            indexGroup: 300,
            accountNormal: this.saleInvoiceModel.writtenoffExpenseAccount.accountNormal,
        };
    }
    get invoiceWriteoffGLExpenseEntry() {
        const commontEntry = this.invoiceWriteoffGLCommonEntry;
        return {
            ...commontEntry,
            debit: this.saleInvoiceModel.writtenoffAmountLocal,
            accountId: this.saleInvoiceModel.writtenoffExpenseAccountId,
            credit: 0,
            index: 2,
            indexGroup: 300,
            accountNormal: Account_1.AccountNormal.DEBIT,
        };
    }
    getInvoiceWriteoffGLEntries() {
        const creditEntry = this.invoiceWriteoffGLExpenseEntry;
        const debitEntry = this.invoiceWriteoffGLReceivableEntry;
        return [debitEntry, creditEntry];
    }
    getInvoiceWriteoffLedger() {
        const entries = this.getInvoiceWriteoffGLEntries();
        return new Ledger_1.Ledger(entries);
    }
}
exports.SaleInvoiceWriteoffGL = SaleInvoiceWriteoffGL;
//# sourceMappingURL=SaleInvoiceWriteoffGL.js.map