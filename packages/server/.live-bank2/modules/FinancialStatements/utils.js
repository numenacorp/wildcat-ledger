"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tableClassNames = exports.formatNumber = void 0;
const lodash_1 = require("lodash");
const formatNumber = (balance, { noCents, divideOn1000 }) => {
    let formattedBalance = parseFloat(balance);
    if (noCents) {
        formattedBalance = parseInt(formattedBalance.toString(), 10);
    }
    if (divideOn1000) {
        formattedBalance /= 1000;
    }
    return formattedBalance.toString();
};
exports.formatNumber = formatNumber;
const tableClassNames = (rows) => {
    return rows.map((row) => {
        const classNames = row?.rowTypes?.map((rowType) => `row-type--${(0, lodash_1.kebabCase)(rowType)}`) || [];
        if (row.id) {
            classNames.push(`row-id--${(0, lodash_1.kebabCase)(row.id)}`);
        }
        return {
            ...row,
            classNames,
        };
    });
};
exports.tableClassNames = tableClassNames;
//# sourceMappingURL=utils.js.map