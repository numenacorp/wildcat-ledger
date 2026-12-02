"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SaleInvoiceTaxEntryTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
const utils_1 = require("../../TaxRates/utils");
class SaleInvoiceTaxEntryTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'id',
                'name',
                'taxRateCode',
                'taxRate',
                'taxRateId',
                'taxRateAmount',
                'taxRateAmountFormatted',
            ];
        };
        this.excludeAttributes = () => {
            return ['*'];
        };
        this.taxRateCode = (taxEntry) => {
            return taxEntry.taxRate.code;
        };
        this.taxRate = (taxEntry) => {
            return taxEntry.taxAmount || taxEntry.taxRate.rate;
        };
        this.name = (taxEntry) => {
            return taxEntry.taxRate.name;
        };
        this.taxRateAmount = (taxEntry) => {
            const taxRate = this.taxRate(taxEntry);
            return this.options.isInclusiveTax
                ? (0, utils_1.getInclusiveTaxAmount)(this.options.subtotal, taxRate)
                : (0, utils_1.getExlusiveTaxAmount)(this.options.subtotal, taxRate);
        };
        this.taxRateAmountFormatted = (taxEntry) => {
            return this.formatNumber(this.taxRateAmount(taxEntry), {
                currencyCode: this.options.currencyCode,
            });
        };
    }
}
exports.SaleInvoiceTaxEntryTransformer = SaleInvoiceTaxEntryTransformer;
//# sourceMappingURL=SaleInvoiceTaxEntry.transformer.js.map