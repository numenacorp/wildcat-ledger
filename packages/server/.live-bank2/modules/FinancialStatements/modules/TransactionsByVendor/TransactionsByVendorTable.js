"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionsByVendorsTable = void 0;
const function_1 = require("fp-ts/function");
const fp_1 = require("../../../../common/fp");
const TransactionsByContactTableRows_1 = require("../TransactionsByContact/TransactionsByContactTableRows");
const Table_utils_1 = require("../../utils/Table.utils");
var ROW_TYPE;
(function (ROW_TYPE) {
    ROW_TYPE["OPENING_BALANCE"] = "OPENING_BALANCE";
    ROW_TYPE["CLOSING_BALANCE"] = "CLOSING_BALANCE";
    ROW_TYPE["TRANSACTION"] = "TRANSACTION";
    ROW_TYPE["VENDOR"] = "VENDOR";
})(ROW_TYPE || (ROW_TYPE = {}));
class TransactionsByVendorsTable extends TransactionsByContactTableRows_1.TransactionsByContactsTableRows {
    constructor(vendorsTransactions, i18n, dateFormat) {
        super();
        this.vendorDetails = (vendor) => {
            const columns = [
                { key: 'vendorName', accessor: 'vendorName' },
                ...Array(5).fill({ key: 'empty', value: '' }),
                {
                    key: 'closingBalanceValue',
                    accessor: 'closingBalance.formattedAmount',
                },
            ];
            return {
                ...(0, Table_utils_1.tableRowMapper)(vendor, columns, { rowTypes: [ROW_TYPE.VENDOR] }),
                children: (0, function_1.flow)((0, fp_1.when)((0, function_1.constant)(vendor.transactions.length > 0), (rows) => [
                    this.contactOpeningBalance(vendor),
                    ...this.contactTransactions(vendor),
                    ...rows,
                ]), (rows) => [...rows, this.contactClosingBalance(vendor)])([]),
            };
        };
        this.vendorRowsMapper = (vendor) => {
            return this.vendorDetails(vendor);
        };
        this.tableRows = () => {
            return this.vendorsTransactions.map(this.vendorRowsMapper);
        };
        this.tableColumns = () => {
            return [
                {
                    key: 'vendor_name',
                    label: this.i18n.t('transactions_by_contact.vendor_name'),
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
        this.vendorsTransactions = vendorsTransactions;
        this.i18n = i18n;
        this.dateFormat = dateFormat;
    }
}
exports.TransactionsByVendorsTable = TransactionsByVendorsTable;
//# sourceMappingURL=TransactionsByVendorTable.js.map