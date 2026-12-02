"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.transformLedgerEntryToTransaction = void 0;
const moment = require("moment");
const transformLedgerEntryToTransaction = (entry) => {
    return {
        date: moment(entry.date).toDate(),
        credit: entry.credit,
        debit: entry.debit,
        currencyCode: entry.currencyCode,
        exchangeRate: entry.exchangeRate,
        accountId: entry.accountId,
        contactId: entry.contactId,
        referenceType: entry.transactionType,
        referenceId: entry.transactionId,
        transactionNumber: entry.transactionNumber,
        transactionType: entry.transactionSubType,
        referenceNumber: entry.referenceNumber,
        note: entry.note,
        index: entry.index,
        indexGroup: entry.indexGroup,
        branchId: entry.branchId,
        userId: entry.userId,
        itemId: entry.itemId,
        projectId: entry.projectId,
        costable: entry.costable,
        taxRateId: entry.taxRateId,
        taxRate: entry.taxRate,
        basis: entry.basis ?? null,
    };
};
exports.transformLedgerEntryToTransaction = transformLedgerEntryToTransaction;
//# sourceMappingURL=utils.js.map