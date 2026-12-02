"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FinancialSheet = void 0;
const moment = require("moment");
const format_number_1 = require("../../../utils/format-number");
class FinancialSheet {
    constructor() {
        this.numberFormat = {
            precision: 2,
            divideOn1000: false,
            showZero: false,
            formatMoney: 'total',
            negativeFormat: 'mines',
        };
        this.dateFormat = 'YYYY MMM DD';
        this.formatTotalNumber = (amount, settings = {}) => {
            const { numberFormat } = this;
            return this.formatNumber(amount, {
                money: numberFormat.formatMoney === 'none' ? false : true,
                excerptZero: false,
                ...settings,
            });
        };
        this.formatPercentage = (amount, overrideSettings = {}) => {
            const percentage = amount * 100;
            const settings = {
                excerptZero: true,
                ...overrideSettings,
                symbol: '%',
                money: false,
            };
            return (0, format_number_1.formatNumber)(percentage, settings);
        };
        this.formatTotalPercentage = (amount, settings = {}) => {
            return this.formatPercentage(amount, {
                ...settings,
                excerptZero: false,
            });
        };
        this.getPercentageBasis = (base, amount) => {
            return base ? amount / base : 0;
        };
        this.getAmountChange = (base, amount) => {
            return base - amount;
        };
        this.getPercentageAmountMeta = (amount) => {
            const formattedAmount = this.formatPercentage(amount);
            return {
                amount,
                formattedAmount,
            };
        };
        this.getPercentageTotalAmountMeta = (amount) => {
            const formattedAmount = this.formatTotalPercentage(amount);
            return { amount, formattedAmount };
        };
    }
    transfromFormatQueryToSettings() {
        const { numberFormat } = this;
        return {
            precision: numberFormat.precision,
            divideOn1000: numberFormat.divideOn1000,
            excerptZero: !numberFormat.showZero,
            negativeFormat: numberFormat.negativeFormat,
            money: numberFormat.formatMoney === 'always',
            currencyCode: this.baseCurrency,
        };
    }
    formatNumber(number, overrideSettings = {}) {
        const settings = {
            ...this.transfromFormatQueryToSettings(),
            ...overrideSettings,
        };
        return (0, format_number_1.formatNumber)(number, settings);
    }
    getAmountMeta(amount, overrideSettings) {
        return {
            amount,
            formattedAmount: this.formatNumber(amount, overrideSettings),
            currencyCode: this.baseCurrency,
        };
    }
    getTotalAmountMeta(amount, title) {
        return {
            ...(title ? { title } : {}),
            amount,
            formattedAmount: this.formatTotalNumber(amount),
            currencyCode: this.baseCurrency,
        };
    }
    getDateMeta(date, format) {
        const dateFormat = format || this.dateFormat || 'YYYY MMM DD';
        return {
            formattedDate: moment(date).format(dateFormat),
            date: moment(date).toDate(),
        };
    }
    getDateFormatted(date, format) {
        const dateFormat = format || this.dateFormat || 'YYYY MMM DD';
        return moment(date).format(dateFormat);
    }
}
exports.FinancialSheet = FinancialSheet;
//# sourceMappingURL=FinancialSheet.js.map