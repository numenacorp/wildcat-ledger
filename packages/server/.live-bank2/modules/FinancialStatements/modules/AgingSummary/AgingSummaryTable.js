"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AgingSummaryTable = void 0;
const function_1 = require("fp-ts/function");
const lodash_1 = require("lodash");
const fp_1 = require("../../../../common/fp");
const AgingReport_1 = require("./AgingReport");
const _constants_1 = require("./_constants");
const FinancialSheetStructure_1 = require("../../common/FinancialSheetStructure");
const FinancialTable_1 = require("../../common/FinancialTable");
const Table_utils_1 = require("../../utils/Table.utils");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
class AgingSummaryTable extends (0, function_1.flow)(FinancialSheetStructure_1.FinancialSheetStructure, FinancialTable_1.FinancialTable)(AgingReport_1.AgingReport) {
    constructor(data, query, i18n) {
        super();
        this.agingNodeAccessors = (node) => {
            return node.aging.map((aging, index) => ({
                key: tableColumnKeys_1.AGING_SUMMARY_COLUMN_KEYS.AGING_PERIOD,
                accessor: `aging[${index}].total.formattedAmount`,
            }));
        };
        this.contactNodeAccessors = (node) => {
            return [
                this.contactNameNodeAccessor,
                {
                    key: tableColumnKeys_1.AGING_SUMMARY_COLUMN_KEYS.CURRENT,
                    accessor: 'current.formattedAmount',
                },
                ...this.agingNodeAccessors(node),
                {
                    key: tableColumnKeys_1.AGING_SUMMARY_COLUMN_KEYS.TOTAL,
                    accessor: 'total.formattedAmount',
                },
            ];
        };
        this.contactNameNode = (node) => {
            const columns = this.contactNodeAccessors(node);
            const meta = {
                rowTypes: [_constants_1.AgingSummaryRowType.Contact],
            };
            return (0, Table_utils_1.tableRowMapper)(node, columns, meta);
        };
        this.contactsNodes = (nodes) => {
            return nodes.map(this.contactNameNode);
        };
        this.totalNodeAccessors = (node) => {
            return [
                { key: 'blank', value: '' },
                {
                    key: tableColumnKeys_1.AGING_SUMMARY_COLUMN_KEYS.CURRENT,
                    accessor: 'current.formattedAmount',
                },
                ...this.agingNodeAccessors(node),
                {
                    key: tableColumnKeys_1.AGING_SUMMARY_COLUMN_KEYS.TOTAL,
                    accessor: 'total.formattedAmount',
                },
            ];
        };
        this.totalNode = (node) => {
            const columns = this.totalNodeAccessors(node);
            const meta = {
                rowTypes: [_constants_1.AgingSummaryRowType.Total],
            };
            return (0, Table_utils_1.tableRowMapper)(node, columns, meta);
        };
        this.tableRows = () => {
            return (0, function_1.flow)((rows) => [...this.contactsRows, ...rows], (0, fp_1.unless)(lodash_1.isEmpty, (rows) => [...rows, this.totalRow]))([]);
        };
        this.agingTableColumns = () => {
            return this.agingPeriods.map((agingPeriod) => {
                return {
                    label: `${agingPeriod.beforeDays} - ${agingPeriod.toDays || this.i18n.t('aging_summary.and_over')}`,
                    key: tableColumnKeys_1.AGING_SUMMARY_COLUMN_KEYS.AGING_PERIOD,
                };
            });
        };
        this.contactNameTableColumn = () => {
            return {
                label: this.i18n.t('aging_summary.customer_name'),
                key: 'customer_name',
            };
        };
        this.tableColumns = () => {
            return this.tableColumnsCellIndexing([
                this.contactNameTableColumn(),
                { label: this.i18n.t('aging_summary.current'), key: 'current' },
                ...this.agingTableColumns(),
                { label: this.i18n.t('aging_summary.total'), key: 'total' },
            ]);
        };
        this.report = data;
        this.i18n = i18n;
        this.query = query;
        this.agingPeriods = this.agingRangePeriods(this.query.asDate, this.query.agingDaysBefore, this.query.agingPeriods);
    }
    get contactNameNodeAccessor() {
        return {
            key: tableColumnKeys_1.AGING_SUMMARY_COLUMN_KEYS.CUSTOMER_NAME,
            accessor: 'customerName',
        };
    }
    get contactsRows() {
        return [];
    }
    get totalRow() {
        return this.totalNode(this.report.total);
    }
}
exports.AgingSummaryTable = AgingSummaryTable;
//# sourceMappingURL=AgingSummaryTable.js.map