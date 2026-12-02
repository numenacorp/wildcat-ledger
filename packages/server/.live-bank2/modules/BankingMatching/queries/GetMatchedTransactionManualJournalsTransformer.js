"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetMatchedTransactionManualJournalsTransformer = void 0;
const lodash_1 = require("lodash");
const Account_1 = require("../../../interfaces/Account");
const Transformer_1 = require("../../Transformer/Transformer");
class GetMatchedTransactionManualJournalsTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'referenceNo',
                'amount',
                'amountFormatted',
                'transactionNo',
                'date',
                'dateFormatted',
                'transactionId',
                'transactionNo',
                'transactionType',
                'transsactionTypeFormatted',
                'transactionNormal',
                'referenceType',
                'referenceId',
            ];
        };
        this.excludeAttributes = () => {
            return ['*'];
        };
    }
    referenceNo(manualJournal) {
        return manualJournal.referenceNo;
    }
    total(manualJournal) {
        const credit = (0, lodash_1.sumBy)(manualJournal?.entries, 'credit');
        const debit = (0, lodash_1.sumBy)(manualJournal?.entries, 'debit');
        return debit - credit;
    }
    amount(manualJournal) {
        return Math.abs(this.total(manualJournal));
    }
    amountFormatted(manualJournal) {
        return this.formatNumber(manualJournal.amount, {
            currencyCode: manualJournal.currencyCode,
            money: true,
        });
    }
    date(manualJournal) {
        return manualJournal.date;
    }
    dateFormatted(manualJournal) {
        return this.formatDate(manualJournal.date);
    }
    transactionId(manualJournal) {
        return manualJournal.id;
    }
    transactionNo(manualJournal) {
        return manualJournal.journalNumber;
    }
    transactionType() {
        return 'ManualJournal';
    }
    transsactionTypeFormatted() {
        return this.context.i18n.t('transaction_type.manual_journal');
    }
    transactionNormal(transaction) {
        const amount = this.total(transaction);
        return amount >= 0 ? Account_1.AccountNormal.DEBIT : Account_1.AccountNormal.CREDIT;
    }
    referenceType() {
        return 'ManualJournal';
    }
    referenceId(transaction) {
        return transaction.id;
    }
}
exports.GetMatchedTransactionManualJournalsTransformer = GetMatchedTransactionManualJournalsTransformer;
//# sourceMappingURL=GetMatchedTransactionManualJournalsTransformer.js.map