"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BalanceSheet = void 0;
const function_1 = require("fp-ts/function");
const BalanceSheetSchema_1 = require("./BalanceSheetSchema");
const BalanceSheetPercentage_1 = require("./BalanceSheetPercentage");
const BalanceSheetComparsionPreviousPeriod_1 = require("./BalanceSheetComparsionPreviousPeriod");
const BalanceSheetComparsionPreviousYear_1 = require("./BalanceSheetComparsionPreviousYear");
const BalanceSheetDatePeriods_1 = require("./BalanceSheetDatePeriods");
const BalanceSheetBase_1 = require("./BalanceSheetBase");
const FinancialSheetStructure_1 = require("../../common/FinancialSheetStructure");
const BalanceSheetQuery_1 = require("./BalanceSheetQuery");
const BalanceSheetFiltering_1 = require("./BalanceSheetFiltering");
const BalanceSheetNetIncome_1 = require("./BalanceSheetNetIncome");
const BalanceSheetAggregators_1 = require("./BalanceSheetAggregators");
const BalanceSheetAccounts_1 = require("./BalanceSheetAccounts");
const Report_types_1 = require("../../types/Report.types");
const FinancialSheet_1 = require("../../common/FinancialSheet");
const _utils_1 = require("./_utils");
class BalanceSheet extends (0, FinancialSheetStructure_1.FinancialSheetStructure)((0, BalanceSheetBase_1.BalanceSheetBase)((0, function_1.flow)(BalanceSheetAggregators_1.BalanceSheetAggregators, BalanceSheetAccounts_1.BalanceSheetAccounts, BalanceSheetNetIncome_1.BalanceSheetNetIncome, BalanceSheetFiltering_1.BalanceSheetFiltering, BalanceSheetDatePeriods_1.BalanceSheetDatePeriods, BalanceSheetComparsionPreviousPeriod_1.BalanceSheetComparsionPreviousPeriod, BalanceSheetComparsionPreviousYear_1.BalanceSheetComparsionPreviousYear, BalanceSheetPercentage_1.BalanceSheetPercentage, BalanceSheetSchema_1.BalanceSheetSchema)(FinancialSheet_1.FinancialSheet))) {
    constructor(query, repository, i18n, meta) {
        super();
        this.parseSchemaNodes = (schema) => {
            return (0, function_1.flow)(this.accountsSchemaParser, this.netIncomeSchemaParser, this.aggregatesSchemaParser)(schema);
        };
        this.sortAccountsNodes = (nodes) => {
            return (0, _utils_1.sortBalanceSheetAccountsNodes)(nodes, this.query.query.columnSortBy, this.query.query.sortOrder);
        };
        this.reportData = () => {
            const balanceSheetSchema = this.getSchema();
            return (0, function_1.flow)(this.parseSchemaNodes, this.reportPercentageCompose, this.sortAccountsNodes, this.reportFilterPlugin)(balanceSheetSchema);
        };
        this.query = new BalanceSheetQuery_1.BalanceSheetQuery(query);
        this.repository = repository;
        this.baseCurrency = meta.baseCurrency;
        this.numberFormat = this.query.query.numberFormat;
        this.dateFormat = meta.dateFormat || Report_types_1.DEFAULT_REPORT_META.dateFormat;
        this.i18n = i18n;
    }
}
exports.BalanceSheet = BalanceSheet;
//# sourceMappingURL=BalanceSheet.js.map