"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentReceivedCostCashGL = void 0;
const lodash_1 = require("lodash");
const Ledger_1 = require("../../Ledger/Ledger");
const Account_1 = require("../../../interfaces/Account");
const AccountingBasis_1 = require("../../../common/types/AccountingBasis");
const increment_1 = require("../../../utils/increment");
class PaymentReceivedCostCashGL {
    constructor(paymentReceived) {
        this.invoicesItemCosts = {};
        this.getPaymentEntryLocalAmount = (entry) => {
            return (entry.paymentAmount * (0, lodash_1.defaultTo)(this.paymentReceived.exchangeRate, 1));
        };
        this.getPaymentEntryRatio = (entry) => {
            const invoiceTotalLocal = (0, lodash_1.defaultTo)(entry.invoice?.totalLocal, 0);
            const paidLocalAmount = this.getPaymentEntryLocalAmount(entry);
            if (invoiceTotalLocal <= 0) {
                return 0;
            }
            return paidLocalAmount / invoiceTotalLocal;
        };
        this.getPaymentEntryCostEntries = (entry) => {
            const invoice = entry.invoice;
            const itemCosts = this.invoicesItemCosts[entry.invoiceId] || [];
            const ratio = this.getPaymentEntryRatio(entry);
            if (!invoice || ratio <= 0 || itemCosts.length === 0) {
                return [];
            }
            const commonEntry = this.costEntriesCommonEntry;
            const getIndexIncrement = (0, increment_1.increment)(0);
            return itemCosts.flatMap((itemCost) => {
                const cost = itemCost.cost * ratio;
                const costEntry = {
                    ...commonEntry,
                    debit: cost,
                    accountId: itemCost.costAccountId,
                    accountNormal: Account_1.AccountNormal.DEBIT,
                    itemId: itemCost.itemId,
                    note: itemCost.description || null,
                    index: getIndexIncrement(),
                };
                const inventoryEntry = {
                    ...commonEntry,
                    credit: cost,
                    accountId: itemCost.inventoryAccountId,
                    accountNormal: Account_1.AccountNormal.DEBIT,
                    itemId: itemCost.itemId,
                    note: itemCost.description || null,
                    index: getIndexIncrement(),
                };
                return [costEntry, inventoryEntry];
            });
        };
        this.getLedger = () => {
            return new Ledger_1.Ledger(this.GLEntries());
        };
        this.paymentReceived = paymentReceived;
    }
    setInvoicesItemCosts(invoicesItemCosts) {
        this.invoicesItemCosts = invoicesItemCosts ?? {};
        return this;
    }
    get costEntriesCommonEntry() {
        return {
            credit: 0,
            debit: 0,
            currencyCode: this.paymentReceived.currencyCode,
            exchangeRate: this.paymentReceived.exchangeRate,
            transactionId: this.paymentReceived.id,
            transactionType: 'PaymentReceive',
            transactionNumber: this.paymentReceived.paymentReceiveNo,
            referenceNumber: this.paymentReceived.referenceNo,
            date: this.paymentReceived.paymentDate,
            userId: this.paymentReceived.userId,
            createdAt: this.paymentReceived.createdAt,
            branchId: this.paymentReceived.branchId,
            indexGroup: 60,
            basis: AccountingBasis_1.AccountingBasis.Cash,
            costable: true,
        };
    }
    GLEntries() {
        return (this.paymentReceived.entries || []).flatMap(this.getPaymentEntryCostEntries);
    }
}
exports.PaymentReceivedCostCashGL = PaymentReceivedCostCashGL;
//# sourceMappingURL=PaymentReceivedCostCashGL.js.map