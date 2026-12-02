"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionsByCustomersTable = void 0;
const function_1 = require("fp-ts/function");
const fp_1 = require("../../../../common/fp");
const TransactionsByContactTableRows_1 = require("../TransactionsByContact/TransactionsByContactTableRows");
const Table_utils_1 = require("../../utils/Table.utils");
var ROW_TYPE;
(function (ROW_TYPE) {
    ROW_TYPE["OPENING_BALANCE"] = "OPENING_BALANCE";
    ROW_TYPE["CLOSING_BALANCE"] = "CLOSING_BALANCE";
    ROW_TYPE["TRANSACTION"] = "TRANSACTION";
    ROW_TYPE["CUSTOMER"] = "CUSTOMER";
})(ROW_TYPE || (ROW_TYPE = {}));
class TransactionsByCustomersTable extends TransactionsByContactTableRows_1.TransactionsByContactsTableRows {
    constructor(customersTransactions, i18n, dateFormat) {
        super();
        this.customerDetails = (customer) => {
            const columns = [
                { key: 'customerName', accessor: 'customerName' },
                ...Array(5).fill({ key: 'empty', value: '' }),
                {
                    key: 'closingBalanceValue',
                    accessor: 'closingBalance.formattedAmount',
                },
            ];
            return {
                ...(0, Table_utils_1.tableRowMapper)(customer, columns, { rowTypes: [ROW_TYPE.CUSTOMER] }),
                children: (0, function_1.flow)((0, fp_1.when)((0, function_1.constant)(customer.transactions.length > 0), (rows) => [
                    this.contactOpeningBalance(customer),
                    ...this.contactTransactions(customer),
                    ...rows,
                ]), (rows) => [...rows, this.contactClosingBalance(customer)])([]),
            };
        };
        this.customerRowsMapper = (customer) => {
            return this.customerDetails(customer);
        };
        this.tableRows = () => {
            return this.customersTransactions.map(this.customerRowsMapper);
        };
        this.tableColumns = () => {
            return [
                {
                    key: 'customer_name',
                    label: this.i18n.t('transactions_by_contact.customer_name'),
                },
                {
                    key: 'account_name',
                    label: this.i18n.t('transactions_by_contact.account_name'),
                },
                {
                    key: 'ref_type',
                    label: this.i18n.t('transactions_by_contact.reference_type'),
                },
                {
                    key: 'transaction_type',
                    label: this.i18n.t('transactions_by_contact.transaction_type'),
                },
                { key: 'credit', label: this.i18n.t('transactions_by_contact.credit') },
                { key: 'debit', label: this.i18n.t('transactions_by_contact.debit') },
                {
                    key: 'running_balance',
                    label: this.i18n.t('transactions_by_contact.running_balance'),
                },
            ];
        };
        this.customersTransactions = customersTransactions;
        this.i18n = i18n;
        this.dateFormat = dateFormat;
    }
}
exports.TransactionsByCustomersTable = TransactionsByCustomersTable;
//# sourceMappingURL=TransactionsByCustomersTable.js.map