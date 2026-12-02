"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatNumber = void 0;
const lodash_1 = require("lodash");
const accounting = require("accounting");
const Currencies = require("js-money/lib/currency");
const getNegativeFormat = (formatName) => {
    switch (formatName) {
        case 'parentheses':
            return '(%s%v)';
        case 'mines':
            return '-%s%v';
    }
};
const getCurrencySign = (currencyCode) => {
    return (0, lodash_1.get)(Currencies, `${currencyCode}.symbol`);
};
const formatNumber = (balance, { precision = 2, divideOn1000 = false, excerptZero = false, negativeFormat = 'mines', thousand = ',', decimal = '.', zeroSign = '', money = true, currencyCode, symbol = '', }) => {
    const formattedSymbol = getCurrencySign(currencyCode);
    const negForamt = getNegativeFormat(negativeFormat);
    const format = '%s%v';
    let formattedBalance = parseFloat(balance);
    if (divideOn1000) {
        formattedBalance /= 1000;
    }
    return accounting.formatMoney(formattedBalance, money ? formattedSymbol : symbol ? symbol : '', precision, thousand, decimal, {
        pos: format,
        neg: negForamt,
        zero: excerptZero ? zeroSign : format,
    });
};
exports.formatNumber = formatNumber;
//# sourceMappingURL=format-number.js.map