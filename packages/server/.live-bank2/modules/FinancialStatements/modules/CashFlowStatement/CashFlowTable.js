"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CashFlowTable = void 0;
const function_1 = require("fp-ts/function");
const lodash_1 = require("lodash");
const moment = require("moment");
const fp_1 = require("../../../../common/fp");
const Cashflow_types_1 = require("./Cashflow.types");
const date_range_collection_1 = require("../../../../utils/date-range-collection");
const Table_utils_1 = require("../../utils/Table.utils");
const deepdash_1 = require("../../../../utils/deepdash");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
var IROW_TYPE;
(function (IROW_TYPE) {
    IROW_TYPE["AGGREGATE"] = "AGGREGATE";
    IROW_TYPE["NET_INCOME"] = "NET_INCOME";
    IROW_TYPE["ACCOUNTS"] = "ACCOUNTS";
    IROW_TYPE["ACCOUNT"] = "ACCOUNT";
    IROW_TYPE["TOTAL"] = "TOTAL";
})(IROW_TYPE || (IROW_TYPE = {}));
const DEEP_CONFIG = { childrenPath: 'children', pathFormat: 'array' };
const DISPLAY_COLUMNS_BY = {
    DATE_PERIODS: 'date_periods',
    TOTAL: 'total',
};
class CashFlowTable {
    constructor(reportStatement, i18n) {
        this.datePeriodsColumnsAccessors = () => {
            return this.dateRangeSet.map((dateRange, index) => ({
                key: `date-range-${index}`,
                accessor: `periods[${index}].total.formattedAmount`,
            }));
        };
        this.totalColumnAccessor = () => {
            return [
                { key: tableColumnKeys_1.CASH_FLOW_COLUMN_KEYS.TOTAL, accessor: 'total.formattedAmount' },
            ];
        };
        this.commonColumns = () => {
            return (0, function_1.flow)((columns) => [
                ...this.totalColumnAccessor(),
                ...columns,
            ], (0, fp_1.when)((0, function_1.constant)(this.isDisplayColumnsBy(DISPLAY_COLUMNS_BY.DATE_PERIODS)), (columns) => [
                ...this.datePeriodsColumnsAccessors(),
                ...columns,
            ]), (columns) => [
                { key: tableColumnKeys_1.CASH_FLOW_COLUMN_KEYS.NAME, accessor: 'label' },
                ...columns,
            ])([]);
        };
        this.regularSectionMapper = (section) => {
            const columns = this.commonColumns();
            return (0, Table_utils_1.tableRowMapper)(section, columns, {
                rowTypes: [IROW_TYPE.AGGREGATE],
                id: section.id,
            });
        };
        this.netIncomeSectionMapper = (section) => {
            const columns = this.commonColumns();
            return (0, Table_utils_1.tableRowMapper)(section, columns, {
                rowTypes: [IROW_TYPE.NET_INCOME, IROW_TYPE.TOTAL],
                id: section.id,
            });
        };
        this.accountsSectionMapper = (section) => {
            const columns = this.commonColumns();
            return (0, Table_utils_1.tableRowMapper)(section, columns, {
                rowTypes: [IROW_TYPE.ACCOUNTS],
                id: section.id,
            });
        };
        this.accountSectionMapper = (section) => {
            const columns = this.commonColumns();
            return (0, Table_utils_1.tableRowMapper)(section, columns, {
                rowTypes: [IROW_TYPE.ACCOUNT],
                id: `account-${section.id}`,
            });
        };
        this.totalSectionMapper = (section) => {
            const columns = this.commonColumns();
            return (0, Table_utils_1.tableRowMapper)(section, columns, {
                rowTypes: [IROW_TYPE.TOTAL],
                id: section.id,
            });
        };
        this.isSectionHasType = (type, section) => {
            return type === section.sectionType;
        };
        this.sectionMapper = (section, _key, _parentSection) => {
            return (0, function_1.flow)((0, fp_1.when)((section) => this.isSectionHasType(Cashflow_types_1.ICashFlowStatementSectionType.AGGREGATE, section), this.regularSectionMapper), (0, fp_1.when)((section) => this.isSectionHasType(Cashflow_types_1.ICashFlowStatementSectionType.CASH_AT_BEGINNING, section), this.regularSectionMapper), (0, fp_1.when)((section) => this.isSectionHasType(Cashflow_types_1.ICashFlowStatementSectionType.NET_INCOME, section), this.netIncomeSectionMapper), (0, fp_1.when)((section) => this.isSectionHasType(Cashflow_types_1.ICashFlowStatementSectionType.ACCOUNTS, section), this.accountsSectionMapper), (0, fp_1.when)((section) => this.isSectionHasType(Cashflow_types_1.ICashFlowStatementSectionType.ACCOUNT, section), this.accountSectionMapper), (0, fp_1.when)((section) => this.isSectionHasType(Cashflow_types_1.ICashFlowStatementSectionType.TOTAL, section), this.totalSectionMapper))(section);
        };
        this.mapSectionsToTableRows = (sections) => {
            return (0, deepdash_1.mapValuesDeep)(sections, this.sectionMapper.bind(this), DEEP_CONFIG);
        };
        this.appendTotalToSectionChildren = (section) => {
            const label = section.footerLabel
                ? this.i18n.t(section.footerLabel)
                : this.i18n.t('financial_sheet.total_row', {
                    args: { value: section.label },
                });
            section.children.push({
                sectionType: Cashflow_types_1.ICashFlowStatementSectionType.TOTAL,
                label,
                periods: section.periods,
                total: section.total,
            });
            return section;
        };
        this.mapSectionsToAppendTotalChildren = (section) => {
            const isSectionHasChildren = (section) => !(0, lodash_1.isEmpty)(section.children);
            return (0, fp_1.when)(isSectionHasChildren, this.appendTotalToSectionChildren.bind(this))(section);
        };
        this.appendTotalToChildren = (sections) => {
            return (0, deepdash_1.mapValuesDeep)(sections, this.mapSectionsToAppendTotalChildren.bind(this), DEEP_CONFIG);
        };
        this.tableRows = () => {
            const sections = this.report.data;
            return (0, function_1.flow)(this.appendTotalToChildren, this.mapSectionsToTableRows)(sections);
        };
        this.totalColumns = () => {
            return [
                {
                    key: tableColumnKeys_1.CASH_FLOW_COLUMN_KEYS.TOTAL,
                    label: this.i18n.t('cash_flow_statement.total'),
                },
            ];
        };
        this.formatColumnLabel = (dateRange) => {
            const monthFormat = (range) => moment(range.toDate).format('YYYY-MM');
            const yearFormat = (range) => moment(range.toDate).format('YYYY');
            const dayFormat = (range) => moment(range.toDate).format('YYYY-MM-DD');
            if (this.isDisplayColumnsType('month')) {
                return monthFormat(dateRange);
            }
            else if (this.isDisplayColumnsType('year')) {
                return yearFormat(dateRange);
            }
            else if (this.isDisplayColumnsType('day')) {
                return dayFormat(dateRange);
            }
            else if (this.isDisplayColumnsType('quarter')) {
                return monthFormat(dateRange);
            }
            else if (this.isDisplayColumnsType('week')) {
                return dayFormat(dateRange);
            }
        };
        this.datePeriodsColumns = () => {
            return this.dateRangeSet.map((dateRange, index) => ({
                key: `date-range-${index}`,
                label: this.formatColumnLabel(dateRange),
            }));
        };
        this.isDisplayColumnsBy = (displayColumnsType) => {
            return this.report.query.displayColumnsType === displayColumnsType;
        };
        this.isDisplayColumnsType = (displayColumnsBy) => {
            return this.report.query.displayColumnsBy === displayColumnsBy;
        };
        this.tableColumns = () => {
            return (0, function_1.flow)((columns) => [...this.totalColumns(), ...columns], (0, fp_1.when)((0, function_1.constant)(this.isDisplayColumnsBy(DISPLAY_COLUMNS_BY.DATE_PERIODS)), (columns) => [...this.datePeriodsColumns(), ...columns]), (columns) => [
                {
                    key: tableColumnKeys_1.CASH_FLOW_COLUMN_KEYS.NAME,
                    label: this.i18n.t('cash_flow_statement.account_name'),
                },
                ...columns,
            ])([]);
        };
        this.report = reportStatement;
        this.i18n = i18n;
        this.dateRangeSet = [];
        this.initDateRangeCollection();
    }
    initDateRangeCollection() {
        this.dateRangeSet = (0, date_range_collection_1.dateRangeFromToCollection)(this.report.query.fromDate, this.report.query.toDate, this.report.query.displayColumnsBy);
    }
}
exports.CashFlowTable = CashFlowTable;
//# sourceMappingURL=CashFlowTable.js.map