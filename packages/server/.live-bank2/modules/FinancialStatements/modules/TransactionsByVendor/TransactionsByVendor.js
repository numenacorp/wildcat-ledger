"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionsByVendor = void 0;
const lodash_1 = require("lodash");
const function_1 = require("fp-ts/function");
const fp_1 = require("../../../../common/fp");
const TransactionsByContact_1 = require("../TransactionsByContact/TransactionsByContact");
const Report_types_1 = require("../../types/Report.types");
const VENDOR_NORMAL = 'credit';
class TransactionsByVendor extends TransactionsByContact_1.TransactionsByContact {
    constructor(transactionsByVendorRepository, filter, i18n, meta) {
        super();
        this.isVendorsPostFilter = () => {
            return (0, lodash_1.isEmpty)(this.filter.vendorsIds);
        };
        this.repository = transactionsByVendorRepository;
        this.filter = filter;
        this.numberFormat = this.filter.numberFormat;
        this.i18n = i18n;
        this.baseCurrency = meta.baseCurrency;
        this.dateFormat = meta.dateFormat || Report_types_1.DEFAULT_REPORT_META.dateFormat;
    }
    vendorTransactions(vendorId, openingBalance) {
        const openingBalanceLedger = this.repository.ledger
            .whereContactId(vendorId)
            .whereFromDate(this.filter.fromDate)
            .whereToDate(this.filter.toDate);
        const openingEntries = openingBalanceLedger.getEntries();
        return (0, function_1.flow)((entries) => entries.map((entry) => this.contactTransactionMapper(entry)), (transactions) => this.contactTransactionRunningBalance(openingBalance, 'credit', transactions))(openingEntries);
    }
    vendorMapper(vendor) {
        const openingBalance = this.getContactOpeningBalance(vendor.id);
        const transactions = this.vendorTransactions(vendor.id, openingBalance);
        const closingBalance = this.getVendorClosingBalance(transactions, openingBalance);
        const currencyCode = this.baseCurrency;
        return {
            vendorName: vendor.displayName,
            openingBalance: this.getTotalAmountMeta(openingBalance, currencyCode),
            closingBalance: this.getTotalAmountMeta(closingBalance, currencyCode),
            transactions,
        };
    }
    getVendorClosingBalance(vendorTransactions, openingBalance) {
        return this.getContactClosingBalance(vendorTransactions, VENDOR_NORMAL, openingBalance);
    }
    vendorsMapper(vendors) {
        return (0, function_1.flow)((nodes) => nodes.map((vendor) => this.vendorMapper(vendor)), (0, fp_1.when)(this.isVendorsPostFilter, this.contactsFilter))(vendors);
    }
    reportData() {
        return this.vendorsMapper(this.repository.vendors);
    }
}
exports.TransactionsByVendor = TransactionsByVendor;
//# sourceMappingURL=TransactionsByVendor.js.map