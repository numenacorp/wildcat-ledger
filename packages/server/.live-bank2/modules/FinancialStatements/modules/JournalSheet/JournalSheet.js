"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JournalSheet = void 0;
const lodash_1 = require("lodash");
const moment = require("moment");
const FinancialSheet_1 = require("../../common/FinancialSheet");
const utils_1 = require("../../../BankingTransactions/utils");
const Report_types_1 = require("../../types/Report.types");
class JournalSheet extends FinancialSheet_1.FinancialSheet {
    constructor(query, repository, i18n, meta) {
        super();
        this.query = query;
        this.repository = repository;
        this.baseCurrency = meta.baseCurrency;
        this.numberFormat = {
            ...this.numberFormat,
            ...this.query.numberFormat,
        };
        this.dateFormat = meta.dateFormat || Report_types_1.DEFAULT_REPORT_META.dateFormat;
        this.i18n = i18n;
    }
    entryMapper(entry) {
        const account = this.repository.accountsGraph.getNodeData(entry.accountId);
        const contact = this.repository.contactsById.get(entry.contactId);
        return {
            entryId: entry.id,
            index: entry.index,
            note: entry.note,
            contactName: (0, lodash_1.get)(contact, 'displayName'),
            contactType: (0, lodash_1.get)(contact, 'contactService'),
            accountName: account.name,
            accountCode: account.code,
            transactionNumber: entry.transactionNumber,
            currencyCode: this.baseCurrency,
            formattedCredit: this.formatNumber(entry.credit),
            formattedDebit: this.formatNumber(entry.debit),
            credit: entry.credit,
            debit: entry.debit,
            createdAt: entry.createdAt,
        };
    }
    entriesMapper(entries) {
        return entries.map(this.entryMapper.bind(this));
    }
    entriesGroupsMapper(entriesGroup, groupEntry) {
        const totalCredit = (0, lodash_1.sumBy)(entriesGroup, 'credit');
        const totalDebit = (0, lodash_1.sumBy)(entriesGroup, 'debit');
        return {
            date: moment(groupEntry.date).toDate(),
            dateFormatted: moment(groupEntry.date).format(this.dateFormat),
            transactionType: groupEntry.transactionType,
            referenceId: groupEntry.transactionId,
            referenceTypeFormatted: this.i18n.t((0, utils_1.getTransactionTypeLabel)(groupEntry.transactionType, groupEntry.transactionSubType)),
            entries: this.entriesMapper(entriesGroup),
            currencyCode: this.baseCurrency,
            credit: totalCredit,
            debit: totalDebit,
            formattedCredit: this.formatTotalNumber(totalCredit),
            formattedDebit: this.formatTotalNumber(totalDebit),
        };
    }
    entriesWalker(entries) {
        return (0, lodash_1.chain)(entries)
            .groupBy((entry) => `${entry.transactionId}-${entry.transactionType}`)
            .map((entriesGroup, _key) => {
            const headEntry = (0, lodash_1.head)(entriesGroup);
            return this.entriesGroupsMapper(entriesGroup, headEntry);
        })
            .value();
    }
    reportData() {
        return this.entriesWalker(this.repository.ledger.entries);
    }
}
exports.JournalSheet = JournalSheet;
//# sourceMappingURL=JournalSheet.js.map