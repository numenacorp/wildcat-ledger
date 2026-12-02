"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GeneralLedgerTable = void 0;
const function_1 = require("fp-ts/function");
const lodash_1 = require("lodash");
const fp_1 = require("../../../../common/fp");
const FinancialSheet_1 = require("../../common/FinancialSheet");
const FinancialSheetStructure_1 = require("../../common/FinancialSheetStructure");
const FinancialTable_1 = require("../../common/FinancialTable");
const utils_1 = require("./utils");
const Table_utils_1 = require("../../utils/Table.utils");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
class GeneralLedgerTable extends (0, function_1.flow)(FinancialSheetStructure_1.FinancialSheetStructure, FinancialTable_1.FinancialTable)(FinancialSheet_1.FinancialSheet) {
    constructor(data, query, meta, i18n) {
        super();
        this.transactionMapper = (account) => (transaction) => {
            const columns = this.transactionColumnAccessors();
            const data = { ...transaction, account };
            const meta = {
                rowTypes: [utils_1.ROW_TYPE.TRANSACTION],
                meta: {
                    referenceType: transaction.referenceType,
                    referenceId: transaction.referenceId,
                },
            };
            return (0, Table_utils_1.tableRowMapper)(data, columns, meta);
        };
        this.transactionsMapper = (account) => {
            const transactionMapper = this.transactionMapper(account);
            return account.transactions.map(transactionMapper);
        };
        this.openingBalanceMapper = (account) => {
            const columns = this.openingBalanceColumnsAccessors();
            const meta = {
                rowTypes: [utils_1.ROW_TYPE.OPENING_BALANCE],
            };
            return (0, Table_utils_1.tableRowMapper)(account, columns, meta);
        };
        this.closingBalanceMapper = (account) => {
            const columns = this.closingBalanceColumnAccessors(account);
            const meta = {
                rowTypes: [utils_1.ROW_TYPE.CLOSING_BALANCE],
            };
            return (0, Table_utils_1.tableRowMapper)(account, columns, meta);
        };
        this.closingBalanceWithSubaccountsMapper = (account) => {
            const columns = this.closingBalanceWithSubaccountsColumnAccessors(account);
            const meta = {
                rowTypes: [utils_1.ROW_TYPE.CLOSING_BALANCE],
            };
            return (0, Table_utils_1.tableRowMapper)(account, columns, meta);
        };
        this.transactionsNode = (account) => {
            const openingBalance = this.openingBalanceMapper(account);
            const transactions = this.transactionsMapper(account);
            const closingBalance = this.closingBalanceMapper(account);
            return (0, fp_1.when)((0, function_1.constant)(!(0, lodash_1.isEmpty)(transactions)), (rows) => [
                openingBalance,
                ...rows,
            ])([...transactions, closingBalance]);
        };
        this.accountMapper = (account) => {
            const columns = this.accountColumnsAccessors();
            const transactions = this.transactionsNode(account);
            const meta = {
                rowTypes: [utils_1.ROW_TYPE.ACCOUNT],
            };
            const row = (0, Table_utils_1.tableRowMapper)(account, columns, meta);
            const closingBalanceWithSubaccounts = this.closingBalanceWithSubaccountsMapper(account);
            const isAppendClosingSubaccounts = () => account.children?.length > 0 && !!account.closingBalanceSubaccounts;
            const children = (0, function_1.flow)((rows) => [
                ...(account?.children ?? []),
                ...rows,
            ], (rows) => [...(transactions ?? []), ...rows], (0, fp_1.when)(isAppendClosingSubaccounts, (rows) => [
                ...rows,
                closingBalanceWithSubaccounts,
            ]))([]);
            return (0, fp_1.assoc)('children', children, row);
        };
        this.accountsMapper = (accounts) => {
            return this.mapNodesDeepReverse(accounts, this.accountMapper);
        };
        this.data = data;
        this.query = query;
        this.meta = meta;
        this.i18n = i18n;
    }
    accountColumnsAccessors() {
        return [
            { key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.DATE, accessor: 'name' },
            { key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.ACCOUNT_NAME, accessor: '_empty_' },
            { key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.REFERENCE_TYPE, accessor: '_empty_' },
            { key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.REFERENCE_NUMBER, accessor: '_empty_' },
            { key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.DESCRIPTION, accessor: 'description' },
            { key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.CREDIT, accessor: '_empty_' },
            { key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.DEBIT, accessor: '_empty_' },
            {
                key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.AMOUNT,
                accessor: 'amount.formattedAmount',
            },
            {
                key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.RUNNING_BALANCE,
                accessor: 'closingBalance.formattedAmount',
            },
        ];
    }
    transactionColumnAccessors() {
        return [
            { key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.DATE, accessor: 'dateFormatted' },
            {
                key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.ACCOUNT_NAME,
                accessor: 'account.name',
            },
            {
                key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.REFERENCE_TYPE,
                accessor: 'transactionTypeFormatted',
            },
            {
                key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.REFERENCE_NUMBER,
                accessor: 'transactionNumber',
            },
            { key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.DESCRIPTION, accessor: 'note' },
            { key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.CREDIT, accessor: 'formattedCredit' },
            { key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.DEBIT, accessor: 'formattedDebit' },
            { key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.AMOUNT, accessor: 'formattedAmount' },
            {
                key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.RUNNING_BALANCE,
                accessor: 'formattedRunningBalance',
            },
        ];
    }
    openingBalanceColumnsAccessors() {
        return [
            {
                key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.DATE,
                value: this.i18n.t('general_ledger.opening_balance'),
            },
            { key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.ACCOUNT_NAME, value: '' },
            { key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.REFERENCE_TYPE, accessor: '_empty_' },
            { key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.REFERENCE_NUMBER, accessor: '_empty_' },
            { key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.DESCRIPTION, accessor: 'description' },
            { key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.CREDIT, accessor: '_empty_' },
            { key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.DEBIT, accessor: '_empty_' },
            {
                key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.AMOUNT,
                accessor: 'openingBalance.formattedAmount',
            },
            {
                key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.RUNNING_BALANCE,
                accessor: 'openingBalance.formattedAmount',
            },
        ];
    }
    closingBalanceColumnAccessors(account) {
        return [
            {
                key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.DATE,
                value: this.i18n.t('general_ledger.closing_balance_for', {
                    args: { accountName: account.name },
                }),
            },
            { key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.ACCOUNT_NAME, value: `` },
            { key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.REFERENCE_TYPE, accessor: '_empty_' },
            { key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.REFERENCE_NUMBER, accessor: '_empty_' },
            { key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.DESCRIPTION, accessor: '_empty_' },
            { key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.CREDIT, accessor: '_empty_' },
            { key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.DEBIT, accessor: '_empty_' },
            {
                key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.AMOUNT,
                accessor: 'closingBalance.formattedAmount',
            },
            {
                key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.RUNNING_BALANCE,
                accessor: 'closingBalance.formattedAmount',
            },
        ];
    }
    closingBalanceWithSubaccountsColumnAccessors(account) {
        return [
            {
                key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.DATE,
                value: `Closing Balance for ${account.name} with sub-accounts`,
            },
            {
                key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.ACCOUNT_NAME,
                value: ``,
            },
            { key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.REFERENCE_TYPE, accessor: '_empty_' },
            { key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.REFERENCE_NUMBER, accessor: '_empty_' },
            { key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.DESCRIPTION, accessor: '_empty_' },
            { key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.CREDIT, accessor: '_empty_' },
            { key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.DEBIT, accessor: '_empty_' },
            {
                key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.AMOUNT,
                accessor: 'closingBalanceSubaccounts.formattedAmount',
            },
            {
                key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.RUNNING_BALANCE,
                accessor: 'closingBalanceSubaccounts.formattedAmount',
            },
        ];
    }
    commonColumns() {
        return [
            {
                key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.DATE,
                label: this.i18n.t('general_ledger.date'),
            },
            {
                key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.ACCOUNT_NAME,
                label: this.i18n.t('general_ledger.account_name'),
            },
            {
                key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.REFERENCE_TYPE,
                label: this.i18n.t('general_ledger.transaction_type'),
            },
            {
                key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.REFERENCE_NUMBER,
                label: this.i18n.t('general_ledger.transaction_number'),
            },
            {
                key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.DESCRIPTION,
                label: this.i18n.t('general_ledger.description'),
            },
            {
                key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.CREDIT,
                label: this.i18n.t('general_ledger.credit'),
            },
            {
                key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.DEBIT,
                label: this.i18n.t('general_ledger.debit'),
            },
            {
                key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.AMOUNT,
                label: this.i18n.t('general_ledger.amount'),
            },
            {
                key: tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS.RUNNING_BALANCE,
                label: this.i18n.t('general_ledger.running_balance'),
            },
        ];
    }
    tableRows() {
        return this.accountsMapper(this.data);
    }
    tableColumns() {
        const columns = this.commonColumns();
        return this.tableColumnsCellIndexing(columns);
    }
}
exports.GeneralLedgerTable = GeneralLedgerTable;
//# sourceMappingURL=GeneralLedgerTable.js.map