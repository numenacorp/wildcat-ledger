"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getExlusiveTaxAmount = exports.getInclusiveTaxAmount = void 0;
const getInclusiveTaxAmount = (amount, taxRate) => {
    return (amount * taxRate) / (100 + taxRate);
};
exports.getInclusiveTaxAmount = getInclusiveTaxAmount;
const getExlusiveTaxAmount = (amount, taxRate) => {
    return (amount * taxRate) / 100;
};
exports.getExlusiveTaxAmount = getExlusiveTaxAmount;
//# sourceMappingURL=utils.js.map