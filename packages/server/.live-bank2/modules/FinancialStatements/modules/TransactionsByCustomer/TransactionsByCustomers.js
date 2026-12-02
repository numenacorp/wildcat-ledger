"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionsByCustomers = void 0;
const lodash_1 = require("lodash");
const function_1 = require("fp-ts/function");
const fp_1 = require("../../../../common/fp");
const TransactionsByContact_1 = require("../TransactionsByContact/TransactionsByContact");
const Report_types_1 = require("../../types/Report.types");
const CUSTOMER_NORMAL = 'debit';
class TransactionsByCustomers extends TransactionsByContact_1.TransactionsByContact {
    constructor(filter, transactionsByCustomersRepository, i18n, meta) {
        super();
        this.isCustomersPostFilter = () => {
            return (0, lodash_1.isEmpty)(this.filter.customersIds);
        };
        this.filter = filter;
        this.repository = transactionsByCustomersRepository;
        this.numberFormat = this.filter.numberFormat;
        this.i18n = i18n;
        this.baseCurrency = meta.baseCurrency;
        this.dateFormat = meta.dateFormat || Report_types_1.DEFAULT_REPORT_META.dateFormat;
    }
    customerTransactions(customerId, openingBalance) {
        const ledger = this.repository.ledger
            .whereContactId(customerId)
            .whereFromDate(this.filter.fromDate)
            .whereToDate(this.filter.toDate);
        const ledgerEntries = ledger.getEntries();
        return (0, function_1.flow)((entries) => entries.map((entry) => this.contactTransactionMapper(entry)), (transactions) => this.contactTransactionRunningBalance(openingBalance, 'debit', transactions))(ledgerEntries);
    }
    customerMapper(customer) {
        const openingBalance = this.getContactOpeningBalance(customer.id);
        const transactions = this.customerTransactions(customer.id, openingBalance);
        const closingBalance = this.getCustomerClosingBalance(transactions, openingBalance);
        const currencyCode = this.baseCurrency;
        return {
            customerName: customer.displayName,
            openingBalance: this.getTotalAmountMeta(openingBalance, currencyCode),
            closingBalance: this.getTotalAmountMeta(closingBalance, currencyCode),
            transactions,
        };
    }
    getCustomerClosingBalance(customerTransactions, openingBalance) {
        return this.getContactClosingBalance(customerTransactions, CUSTOMER_NORMAL, openingBalance);
    }
    customersMapper(customers) {
        return (0, function_1.flow)((nodes) => nodes.map((customer) => this.customerMapper(customer)), (0, fp_1.when)(this.isCustomersPostFilter, this.contactsFilter))(customers);
    }
    reportData() {
        return this.customersMapper(this.repository.customers);
    }
}
exports.TransactionsByCustomers = TransactionsByCustomers;
//# sourceMappingURL=TransactionsByCustomers.js.map