"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ARAgingSummarySheet = void 0;
const function_1 = require("fp-ts/function");
const lodash_1 = require("lodash");
const fp_1 = require("../../../../common/fp");
const AgingSummary_1 = require("../AgingSummary/AgingSummary");
const all_conditions_passed_1 = require("../../../../utils/all-conditions-passed");
const Report_types_1 = require("../../types/Report.types");
class ARAgingSummarySheet extends AgingSummary_1.AgingSummaryReport {
    constructor(query, repository, meta) {
        super();
        this.customerTransformer = (customer) => {
            const agingPeriods = this.getContactAgingPeriods(customer.id);
            const currentTotal = this.getContactCurrentTotal(customer.id);
            const agingPeriodsTotal = this.getAgingPeriodsTotal(agingPeriods);
            const amount = (0, lodash_1.sum)([agingPeriodsTotal, currentTotal]);
            return {
                customerName: customer.displayName,
                current: this.formatAmount(currentTotal),
                aging: agingPeriods,
                total: this.formatTotalAmount(amount),
            };
        };
        this.customersMapper = (customers) => {
            return customers.map(this.customerTransformer);
        };
        this.filterNoneZeroAccountNode = (node) => {
            return node.total.amount !== 0;
        };
        this.customerNodeFilter = (customerNode) => {
            const { noneZero } = this.query;
            const conditions = [[noneZero, this.filterNoneZeroAccountNode]];
            return (0, all_conditions_passed_1.allPassedConditionsPass)(conditions)(customerNode);
        };
        this.customersFilter = (customers) => {
            return customers.filter(this.customerNodeFilter);
        };
        this.isCustomersFilterEnabled = () => {
            return (0, lodash_1.isEmpty)(this.query.customersIds);
        };
        this.customersWalker = (customers) => {
            return (0, function_1.flow)(this.customersMapper, (0, fp_1.when)(this.isCustomersFilterEnabled, this.customersFilter))(customers);
        };
        this.getCustomersTotal = (customersAgingPeriods) => {
            const totalAgingPeriods = this.getTotalAgingPeriods(customersAgingPeriods);
            const totalCurrent = this.getTotalCurrent(customersAgingPeriods);
            const totalCustomersTotal = this.getTotalContactsTotals(customersAgingPeriods);
            return {
                current: this.formatTotalAmount(totalCurrent),
                aging: totalAgingPeriods,
                total: this.formatTotalAmount(totalCustomersTotal),
            };
        };
        this.reportData = () => {
            const customersAgingPeriods = this.customersWalker(this.repository.customers);
            const customersTotal = this.getCustomersTotal(customersAgingPeriods);
            return {
                customers: customersAgingPeriods,
                total: customersTotal,
            };
        };
        this.query = query;
        this.repository = repository;
        this.baseCurrency = meta.baseCurrency;
        this.numberFormat = this.query.numberFormat;
        this.dateFormat = meta.dateFormat || Report_types_1.DEFAULT_REPORT_META.dateFormat;
        this.overdueInvoicesByContactId =
            this.repository.overdueInvoicesByContactId;
        this.currentInvoicesByContactId =
            this.repository.currentInvoicesByContactId;
        this.agingPeriods = this.agingRangePeriods(this.query.asDate, this.query.agingDaysBefore, this.query.agingPeriods);
    }
    reportColumns() {
        return this.agingPeriods;
    }
}
exports.ARAgingSummarySheet = ARAgingSummarySheet;
//# sourceMappingURL=ARAgingSummarySheet.js.map