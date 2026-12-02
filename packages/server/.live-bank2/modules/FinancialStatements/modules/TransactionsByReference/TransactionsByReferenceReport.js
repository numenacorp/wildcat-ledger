"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionsByReference = void 0;
const FinancialSheet_1 = require("../../common/FinancialSheet");
const Report_types_1 = require("../../types/Report.types");
class TransactionsByReference extends FinancialSheet_1.FinancialSheet {
    constructor(transactions, query, meta) {
        super();
        this.transactionMapper = (transaction) => {
            return {
                date: this.getDateMeta(transaction.date),
                credit: this.getAmountMeta(transaction.credit, { money: false }),
                debit: this.getAmountMeta(transaction.debit, { money: false }),
                referenceType: transaction.referenceType,
                referenceId: transaction.referenceId,
                formattedReferenceType: transaction.referenceTypeFormatted,
                contactId: transaction.contactId,
                contactType: transaction.contactType,
                formattedContactType: transaction.contactType || '',
                accountName: transaction.account?.name || '',
                accountCode: transaction.account?.code || '',
                accountId: transaction.accountId,
                basis: transaction.basis ?? null,
            };
        };
        this.transactionsMapper = (transactions) => {
            return transactions.map(this.transactionMapper);
        };
        this.transactions = transactions;
        this.query = query;
        this.baseCurrency = meta.baseCurrency;
        this.dateFormat = meta.dateFormat || Report_types_1.DEFAULT_REPORT_META.dateFormat;
    }
    reportData() {
        return this.transactionsMapper(this.transactions);
    }
}
exports.TransactionsByReference = TransactionsByReference;
//# sourceMappingURL=TransactionsByReferenceReport.js.map