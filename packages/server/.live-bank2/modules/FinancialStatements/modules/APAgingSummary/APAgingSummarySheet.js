"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.APAgingSummarySheet = void 0;
const lodash_1 = require("lodash");
const function_1 = require("fp-ts/function");
const fp_1 = require("../../../../common/fp");
const AgingSummary_1 = require("../AgingSummary/AgingSummary");
const all_conditions_passed_1 = require("../../../../utils/all-conditions-passed");
const Report_types_1 = require("../../types/Report.types");
class APAgingSummarySheet extends AgingSummary_1.AgingSummaryReport {
    constructor(query, repository, meta) {
        super();
        this.getVendorsTotal = (vendorsAgingPeriods) => {
            const totalAgingPeriods = this.getTotalAgingPeriods(vendorsAgingPeriods);
            const totalCurrent = this.getTotalCurrent(vendorsAgingPeriods);
            const totalVendorsTotal = this.getTotalContactsTotals(vendorsAgingPeriods);
            return {
                current: this.formatTotalAmount(totalCurrent),
                aging: totalAgingPeriods,
                total: this.formatTotalAmount(totalVendorsTotal),
            };
        };
        this.vendorTransformer = (vendor) => {
            const agingPeriods = this.getContactAgingPeriods(vendor.id);
            const currentTotal = this.getContactCurrentTotal(vendor.id);
            const agingPeriodsTotal = this.getAgingPeriodsTotal(agingPeriods);
            const amount = (0, lodash_1.sum)([agingPeriodsTotal, currentTotal]);
            return {
                vendorName: vendor.displayName,
                current: this.formatAmount(currentTotal),
                aging: agingPeriods,
                total: this.formatTotalAmount(amount),
            };
        };
        this.vendorsMapper = (vendors) => {
            return vendors.map(this.vendorTransformer);
        };
        this.filterNoneZeroVendorNode = (vendorNode) => {
            return vendorNode.total.amount !== 0;
        };
        this.vendorNodeFilter = (vendorNode) => {
            const { noneZero } = this.query;
            const conditions = [[noneZero, this.filterNoneZeroVendorNode]];
            return (0, all_conditions_passed_1.allPassedConditionsPass)(conditions)(vendorNode);
        };
        this.vendorsFilter = (vendorNodes) => {
            return vendorNodes.filter(this.vendorNodeFilter);
        };
        this.isVendorNodesFilter = () => {
            return (0, lodash_1.isEmpty)(this.query.vendorsIds);
        };
        this.vendorsSection = (vendors) => {
            return (0, function_1.flow)(this.vendorsMapper, (0, fp_1.when)(this.isVendorNodesFilter, this.vendorsFilter))(vendors);
        };
        this.reportData = () => {
            const vendorsAgingPeriods = this.vendorsSection(this.repository.vendors);
            const vendorsTotal = this.getVendorsTotal(vendorsAgingPeriods);
            return {
                vendors: vendorsAgingPeriods,
                total: vendorsTotal,
            };
        };
        this.reportColumns = () => {
            return this.agingPeriods;
        };
        this.query = query;
        this.repository = repository;
        this.baseCurrency = meta.baseCurrency;
        this.numberFormat = this.query.numberFormat;
        this.dateFormat = meta.dateFormat || Report_types_1.DEFAULT_REPORT_META.dateFormat;
        this.overdueInvoicesByContactId = this.repository.overdueBillsByVendorId;
        this.currentInvoicesByContactId = this.repository.dueBillsByVendorId;
        this.agingPeriods = this.agingRangePeriods(this.query.asDate, this.query.agingDaysBefore, this.query.agingPeriods);
    }
}
exports.APAgingSummarySheet = APAgingSummarySheet;
//# sourceMappingURL=APAgingSummarySheet.js.map