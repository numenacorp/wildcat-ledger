"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomerBalanceSummaryTable = void 0;
const function_1 = require("fp-ts/function");
const fp_1 = require("../../../../common/fp");
const Table_utils_1 = require("../../utils/Table.utils");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
var TABLE_ROWS_TYPES;
(function (TABLE_ROWS_TYPES) {
    TABLE_ROWS_TYPES["CUSTOMER"] = "CUSTOMER";
    TABLE_ROWS_TYPES["TOTAL"] = "TOTAL";
})(TABLE_ROWS_TYPES || (TABLE_ROWS_TYPES = {}));
class CustomerBalanceSummaryTable {
    constructor(report, query, i18n) {
        this.getPercentageColumnsAccessor = () => {
            return [
                {
                    key: 'percentageOfColumn',
                    accessor: 'percentageOfColumn.formattedAmount',
                },
            ];
        };
        this.getCustomerColumnsAccessor = () => {
            const columns = [
                { key: tableColumnKeys_1.CONTACT_BALANCE_COLUMN_KEYS.NAME, accessor: 'customerName' },
                {
                    key: tableColumnKeys_1.CONTACT_BALANCE_COLUMN_KEYS.TOTAL,
                    accessor: 'total.formattedAmount',
                },
            ];
            return (0, function_1.flow)((0, fp_1.when)((0, function_1.constant)(this.query.percentageColumn), (cols) => [
                ...this.getPercentageColumnsAccessor(),
                ...cols,
            ]), (cols) => [...columns, ...cols])([]);
        };
        this.getTotalColumnsAccessor = () => {
            const columns = [
                {
                    key: tableColumnKeys_1.CONTACT_BALANCE_COLUMN_KEYS.NAME,
                    value: this.i18n.t('contact_summary_balance.total'),
                },
                {
                    key: tableColumnKeys_1.CONTACT_BALANCE_COLUMN_KEYS.TOTAL,
                    accessor: 'total.formattedAmount',
                },
            ];
            return (0, function_1.flow)((0, fp_1.when)((0, function_1.constant)(this.query.percentageColumn), (cols) => [
                ...this.getPercentageColumnsAccessor(),
                ...cols,
            ]), (cols) => [...columns, ...cols])([]);
        };
        this.totalTransformer = (total) => {
            const columns = this.getTotalColumnsAccessor();
            return (0, Table_utils_1.tableRowMapper)(total, columns, {
                rowTypes: [TABLE_ROWS_TYPES.TOTAL],
            });
        };
        this.tableColumns = () => {
            const columns = [
                {
                    key: tableColumnKeys_1.CONTACT_BALANCE_COLUMN_KEYS.NAME,
                    label: this.i18n.t('contact_summary_balance.account_name'),
                },
                {
                    key: tableColumnKeys_1.CONTACT_BALANCE_COLUMN_KEYS.TOTAL,
                    label: this.i18n.t('contact_summary_balance.total'),
                },
            ];
            return (0, fp_1.when)((0, function_1.constant)(this.query.percentageColumn), (cols) => [
                ...cols,
                {
                    key: tableColumnKeys_1.CONTACT_BALANCE_COLUMN_KEYS.PERCENTAGE_OF_COLUMN,
                    label: this.i18n.t('contact_summary_balance.percentage_column'),
                },
            ])(columns);
        };
        this.report = report;
        this.i18n = i18n;
        this.query = query;
    }
    customersTransformer(customers) {
        const columns = this.getCustomerColumnsAccessor();
        return (0, Table_utils_1.tableMapper)(customers, columns, {
            rowTypes: [TABLE_ROWS_TYPES.CUSTOMER],
        });
    }
    tableRows() {
        const customers = this.customersTransformer(this.report.customers);
        const total = this.totalTransformer(this.report.total);
        return customers.length > 0 ? [...customers, total] : [];
    }
}
exports.CustomerBalanceSummaryTable = CustomerBalanceSummaryTable;
//# sourceMappingURL=CustomerBalanceSummaryTableRows.js.map