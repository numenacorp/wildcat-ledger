"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalesTaxLiabilitySummary = void 0;
const function_1 = require("fp-ts/function");
const A = require("fp-ts/Array");
const lodash_1 = require("lodash");
const FinancialSheet_1 = require("../../common/FinancialSheet");
const Report_types_1 = require("../../types/Report.types");
class SalesTaxLiabilitySummary extends FinancialSheet_1.FinancialSheet {
    constructor(query, repository, meta) {
        super();
        this.taxRateLiability = (taxRate) => {
            const payableTax = this.repository.taxesPayableByTaxRateId[taxRate.id];
            const salesTax = this.repository.accountTransactionsByTaxRateId[taxRate.id];
            const payableTaxAmount = payableTax
                ? payableTax.credit - payableTax.debit
                : 0;
            const salesTaxAmount = salesTax ? salesTax.credit - salesTax.debit : 0;
            const taxPercentage = this.getPercentageBasis(salesTaxAmount, payableTaxAmount);
            const collectedTaxAmount = payableTax ? payableTax.debit : 0;
            return {
                id: taxRate.id,
                taxName: `${taxRate.name} (${taxRate.rate}%)`,
                taxableAmount: this.getAmountMeta(salesTaxAmount),
                taxAmount: this.getAmountMeta(payableTaxAmount),
                taxPercentage: this.getPercentageTotalAmountMeta(taxPercentage),
                collectedTaxAmount: this.getAmountMeta(collectedTaxAmount),
            };
        };
        this.filterNonTransactionsTaxRates = (nodes) => {
            return nodes.filter((node) => {
                const salesTrxs = this.repository.accountTransactionsByTaxRateId[node.id];
                const payableTrxs = this.repository.taxesPayableByTaxRateId[node.id];
                return !(0, lodash_1.isEmpty)(salesTrxs) || !(0, lodash_1.isEmpty)(payableTrxs);
            });
        };
        this.taxRatesLiability = () => {
            return (0, function_1.flow)(A.map(this.taxRateLiability), this.filterNonTransactionsTaxRates)(this.repository.taxRates);
        };
        this.taxRatesTotal = (nodes) => {
            const taxableAmount = (0, lodash_1.sumBy)(nodes, 'taxableAmount.amount');
            const taxAmount = (0, lodash_1.sumBy)(nodes, 'taxAmount.amount');
            const collectedTaxAmount = (0, lodash_1.sumBy)(nodes, 'collectedTaxAmount.amount');
            return {
                taxableAmount: this.getTotalAmountMeta(taxableAmount),
                taxAmount: this.getTotalAmountMeta(taxAmount),
                collectedTaxAmount: this.getTotalAmountMeta(collectedTaxAmount),
            };
        };
        this.reportData = () => {
            const taxRates = this.taxRatesLiability();
            const total = this.taxRatesTotal(taxRates);
            return { taxRates, total };
        };
        this.query = query;
        this.repository = repository;
        this.baseCurrency = meta.baseCurrency;
        this.dateFormat = meta.dateFormat || Report_types_1.DEFAULT_REPORT_META.dateFormat;
        this.numberFormat = {
            ...this.numberFormat,
            ...this.query.numberFormat,
        };
    }
}
exports.SalesTaxLiabilitySummary = SalesTaxLiabilitySummary;
//# sourceMappingURL=SalesTaxLiabilitySummary.js.map