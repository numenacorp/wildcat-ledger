"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomerBalanceSummaryReport = void 0;
const lodash_1 = require("lodash");
const function_1 = require("fp-ts/function");
const fp_1 = require("../../../../common/fp");
const ContactBalanceSummary_1 = require("../ContactBalanceSummary/ContactBalanceSummary");
const Report_types_1 = require("../../types/Report.types");
class CustomerBalanceSummaryReport extends ContactBalanceSummary_1.ContactBalanceSummaryReport {
    constructor(ledger, customers, filter, meta) {
        super();
        this.customerMapper = (customer) => {
            const closingBalance = this.ledger
                .whereContactId(customer.id)
                .getClosingBalance();
            return {
                id: customer.id,
                customerName: customer.displayName,
                total: this.getContactTotalFormat(closingBalance),
            };
        };
        this.customersMapper = (customers) => {
            return customers.map(this.customerMapper);
        };
        this.isCustomersPostFilter = () => {
            return (0, lodash_1.isEmpty)(this.filter.customersIds);
        };
        this.getCustomersSection = (customers) => {
            return (0, function_1.flow)(this.customersMapper, (0, fp_1.when)((0, function_1.constant)(this.filter.percentageColumn), this.contactCamparsionPercentageOfColumn), (0, fp_1.when)(this.isCustomersPostFilter, this.contactsFilter))(customers);
        };
        this.reportData = () => {
            const customersSections = this.getCustomersSection(this.customers);
            const customersTotal = this.getContactsTotalSection(customersSections);
            return {
                customers: customersSections,
                total: customersTotal,
            };
        };
        this.ledger = ledger;
        this.baseCurrency = meta.baseCurrency;
        this.customers = customers;
        this.filter = filter;
        this.numberFormat = this.filter.numberFormat;
        this.dateFormat = meta.dateFormat || Report_types_1.DEFAULT_REPORT_META.dateFormat;
    }
}
exports.CustomerBalanceSummaryReport = CustomerBalanceSummaryReport;
//# sourceMappingURL=CustomerBalanceSummary.js.map