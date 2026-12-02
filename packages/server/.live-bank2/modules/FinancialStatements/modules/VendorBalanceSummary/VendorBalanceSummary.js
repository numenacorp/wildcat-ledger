"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VendorBalanceSummaryReport = void 0;
const lodash_1 = require("lodash");
const function_1 = require("fp-ts/function");
const fp_1 = require("../../../../common/fp");
const ContactBalanceSummary_1 = require("../ContactBalanceSummary/ContactBalanceSummary");
const Report_types_1 = require("../../types/Report.types");
class VendorBalanceSummaryReport extends ContactBalanceSummary_1.ContactBalanceSummaryReport {
    constructor(repository, filter, meta) {
        super();
        this.vendorMapper = (vendor) => {
            const closingBalance = this.repository.ledger
                .whereContactId(vendor.id)
                .getClosingBalance();
            return {
                id: vendor.id,
                vendorName: vendor.displayName,
                total: this.getContactTotalFormat(closingBalance),
            };
        };
        this.vendorsMapper = (vendors) => {
            return vendors.map(this.vendorMapper);
        };
        this.isVendorsPostFilter = () => {
            return (0, lodash_1.isEmpty)(this.filter.vendorsIds);
        };
        this.repository = repository;
        this.ledger = this.repository.ledger;
        this.baseCurrency = meta.baseCurrency;
        this.filter = filter;
        this.numberFormat = this.filter.numberFormat;
        this.dateFormat = meta.dateFormat || Report_types_1.DEFAULT_REPORT_META.dateFormat;
    }
    getVendorsSection(vendors) {
        return (0, function_1.flow)(this.vendorsMapper, (0, fp_1.when)((0, function_1.constant)(this.filter.percentageColumn), this.contactCamparsionPercentageOfColumn), (0, fp_1.when)(this.isVendorsPostFilter, this.contactsFilter))(vendors);
    }
    reportData() {
        const vendors = this.getVendorsSection(this.repository.vendors);
        const total = this.getContactsTotalSection(vendors);
        return { vendors, total };
    }
}
exports.VendorBalanceSummaryReport = VendorBalanceSummaryReport;
//# sourceMappingURL=VendorBalanceSummary.js.map