"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionsByContactsTableRows = void 0;
const moment = require("moment");
const Table_utils_1 = require("../../utils/Table.utils");
var ROW_TYPE;
(function (ROW_TYPE) {
    ROW_TYPE["OPENING_BALANCE"] = "OPENING_BALANCE";
    ROW_TYPE["CLOSING_BALANCE"] = "CLOSING_BALANCE";
    ROW_TYPE["TRANSACTION"] = "TRANSACTION";
    ROW_TYPE["CUSTOMER"] = "CUSTOMER";
})(ROW_TYPE || (ROW_TYPE = {}));
class TransactionsByContactsTableRows {
    constructor() {
        this.dateAccessor = (value) => {
            return moment(value.date).format(this.dateFormat);
        };
        this.contactTransactions = (contact) => {
            const columns = [
                { key: 'date', accessor: this.dateAccessor },
                { key: 'account', accessor: 'accountName' },
                { key: 'transactionType', accessor: 'transactionType' },
                { key: 'transactionNumber', accessor: 'transactionNumber' },
                { key: 'credit', accessor: 'credit.formattedAmount' },
                { key: 'debit', accessor: 'debit.formattedAmount' },
                { key: 'runningBalance', accessor: 'runningBalance.formattedAmount' },
            ];
            return (0, Table_utils_1.tableMapper)(contact.transactions, columns, {
                rowTypes: [ROW_TYPE.TRANSACTION],
            });
        };
        this.contactOpeningBalance = (contact) => {
            const columns = [
                {
                    key: 'openingBalanceLabel',
                    value: this.i18n.t('transactions_by_contact.opening_balance'),
                },
                ...Array(5).fill({ key: 'empty', value: '' }),
                {
                    key: 'openingBalanceValue',
                    accessor: 'openingBalance.formattedAmount',
                },
            ];
            return (0, Table_utils_1.tableRowMapper)(contact, columns, {
                rowTypes: [ROW_TYPE.OPENING_BALANCE],
            });
        };
        this.contactClosingBalance = (contact) => {
            const columns = [
                {
                    key: 'closingBalanceLabel',
                    value: this.i18n.t('transactions_by_contact.closing_balance'),
                },
                ...Array(5).fill({ key: 'empty', value: '' }),
                {
                    key: 'closingBalanceValue',
                    accessor: 'closingBalance.formattedAmount',
                },
            ];
            return (0, Table_utils_1.tableRowMapper)(contact, columns, {
                rowTypes: [ROW_TYPE.CLOSING_BALANCE],
            });
        };
    }
}
exports.TransactionsByContactsTableRows = TransactionsByContactsTableRows;
//# sourceMappingURL=TransactionsByContactTableRows.js.map