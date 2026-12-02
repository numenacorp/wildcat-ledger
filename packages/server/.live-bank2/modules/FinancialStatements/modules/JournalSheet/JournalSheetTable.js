"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JournalSheetTable = void 0;
const function_1 = require("fp-ts/function");
const lodash_1 = require("lodash");
const types_1 = require("./types");
const FinancialTable_1 = require("../../common/FinancialTable");
const FinancialSheetStructure_1 = require("../../common/FinancialSheetStructure");
const FinancialSheet_1 = require("../../common/FinancialSheet");
const Table_utils_1 = require("../../utils/Table.utils");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
class JournalSheetTable extends (0, function_1.flow)(FinancialTable_1.FinancialTable, FinancialSheetStructure_1.FinancialSheetStructure)(FinancialSheet_1.FinancialSheet) {
    constructor(data, query, i18n) {
        super();
        this.groupColumnsAccessors = () => {
            return [
                { key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.DATE, accessor: 'dateFormatted' },
                {
                    key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.TRANSACTION_TYPE,
                    accessor: 'referenceTypeFormatted',
                },
                {
                    key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.TRANSACTION_NUMBER,
                    accessor: 'entry.transactionNumber',
                },
                { key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.DESCRIPTION, accessor: 'entry.note' },
                { key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.ACCOUNT_CODE, accessor: 'entry.accountCode' },
                { key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.ACCOUNT_NAME, accessor: 'entry.accountName' },
                { key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.DEBIT, accessor: 'entry.formattedDebit' },
                { key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.CREDIT, accessor: 'entry.formattedCredit' },
            ];
        };
        this.entryColumnsAccessors = () => {
            return [
                { key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.DATE, accessor: '_empty_' },
                { key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.TRANSACTION_TYPE, accessor: '_empty_' },
                {
                    key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.TRANSACTION_NUMBER,
                    accessor: 'transactionNumber',
                },
                { key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.DESCRIPTION, accessor: 'note' },
                { key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.ACCOUNT_CODE, accessor: 'accountCode' },
                { key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.ACCOUNT_NAME, accessor: 'accountName' },
                { key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.DEBIT, accessor: 'formattedDebit' },
                { key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.CREDIT, accessor: 'formattedCredit' },
            ];
        };
        this.totalEntryColumnAccessors = () => {
            return [
                { key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.DATE, accessor: '_empty_' },
                { key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.TRANSACTION_TYPE, accessor: '_empty_' },
                { key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.TRANSACTION_NUMBER, accessor: '_empty_' },
                { key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.DESCRIPTION, accessor: '_empty_' },
                { key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.ACCOUNT_CODE, accessor: '_empty_' },
                { key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.ACCOUNT_NAME, accessor: '_empty_' },
                { key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.DEBIT, accessor: 'formattedDebit' },
                { key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.CREDIT, accessor: 'formattedCredit' },
            ];
        };
        this.blankEnrtyColumnAccessors = () => {
            return [
                { key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.DATE, value: '' },
                { key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.TRANSACTION_TYPE, value: '' },
                { key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.TRANSACTION_NUMBER, value: '' },
                { key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.DESCRIPTION, value: '' },
                { key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.ACCOUNT_CODE, value: '' },
                { key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.ACCOUNT_NAME, value: '' },
                { key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.DEBIT, value: '' },
                { key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.CREDIT, value: '' },
            ];
        };
        this.firstEntryGroupMapper = (group) => {
            const meta = {
                rowTypes: [types_1.ROW_TYPE.ENTRY],
                meta: {
                    referenceType: group.transactionType,
                    referenceId: group.referenceId,
                },
            };
            const computedGroup = { ...group, entry: (0, lodash_1.first)(group.entries) };
            const columns = this.groupColumnsAccessors();
            return (0, Table_utils_1.tableRowMapper)(computedGroup, columns, meta);
        };
        this.entryMapper = (entry, reference) => {
            const columns = this.entryColumnsAccessors();
            const meta = {
                rowTypes: [types_1.ROW_TYPE.ENTRY],
                ...(reference && {
                    meta: {
                        referenceType: reference.referenceType,
                        referenceId: reference.referenceId,
                    },
                }),
            };
            return (0, Table_utils_1.tableRowMapper)(entry, columns, meta);
        };
        this.entriesMapper = (group) => {
            const entries = group.entries.slice(1);
            const reference = {
                referenceType: group.transactionType,
                referenceId: group.referenceId,
            };
            return entries.map((entry) => this.entryMapper(entry, reference));
        };
        this.totalEntryMapper = (group) => {
            const total = this.totalEntryColumnAccessors();
            const meta = {
                rowTypes: [types_1.ROW_TYPE.TOTAL],
            };
            return (0, Table_utils_1.tableRowMapper)(group, total, meta);
        };
        this.blankEntryMapper = () => {
            const columns = this.blankEnrtyColumnAccessors();
            const meta = {};
            return (0, Table_utils_1.tableRowMapper)({}, columns, meta);
        };
        this.groupMapper = (group) => {
            const firstRow = this.firstEntryGroupMapper(group);
            const lastRows = this.entriesMapper(group);
            const totalRow = this.totalEntryMapper(group);
            const blankRow = this.blankEntryMapper();
            return [firstRow, ...lastRows, totalRow, blankRow];
        };
        this.groupsMapper = (entries) => {
            return entries.map((group) => this.groupMapper(group)).flat();
        };
        this.data = data;
        this.query = query;
        this.i18n = i18n;
    }
    commonColumns() {
        return [
            {
                key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.DATE,
                label: this.i18n.t('journal_sheet.date'),
            },
            {
                key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.TRANSACTION_TYPE,
                label: this.i18n.t('journal_sheet.transaction_type'),
            },
            {
                key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.TRANSACTION_NUMBER,
                label: this.i18n.t('journal_sheet.transaction_number'),
            },
            {
                key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.DESCRIPTION,
                label: this.i18n.t('journal_sheet.description'),
            },
            {
                key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.ACCOUNT_CODE,
                label: this.i18n.t('journal_sheet.account_code'),
            },
            {
                key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.ACCOUNT_NAME,
                label: this.i18n.t('journal_sheet.account_name'),
            },
            {
                key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.DEBIT,
                label: this.i18n.t('journal_sheet.debit'),
            },
            {
                key: tableColumnKeys_1.JOURNAL_COLUMN_KEYS.CREDIT,
                label: this.i18n.t('journal_sheet.credit'),
            },
        ];
    }
    tableData() {
        return this.groupsMapper(this.data);
    }
    tableColumns() {
        const columns = this.commonColumns();
        return this.tableColumnsCellIndexing(columns);
    }
}
exports.JournalSheetTable = JournalSheetTable;
//# sourceMappingURL=JournalSheetTable.js.map