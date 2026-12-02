"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.multiNumberParse = void 0;
const validGrouping = (integerPart, sep) => integerPart.split(sep).reduce((acc, group, idx) => {
    if (idx > 0) {
        return acc && group.length === 3;
    }
    return acc && group.length;
}, true);
const multiNumberParse = (number, standardDecSep = '.') => {
    if (typeof number === 'number') {
        return number;
    }
    if (!number || typeof number !== 'string') {
        throw new TypeError('number must be a string');
    }
    if (typeof standardDecSep !== 'string' || standardDecSep.length !== 1) {
        throw new TypeError('standardDecSep must be a single character string');
    }
    const negative = number[0] === '-';
    const stripped = number
        .replace(/[^\d]+$/, '')
        .slice(negative ? 1 : 0);
    const separatorMatches = stripped.match(/[^\d]/g) || [];
    const separators = separatorMatches.reduce((acc, sep, idx) => {
        const sepChr = `str_${sep.codePointAt(0)}`;
        const cnt = ((acc[sepChr] || {}).cnt || 0) + 1;
        return {
            ...acc,
            [sepChr]: {
                sep,
                cnt,
                lastIdx: idx,
            },
        };
    }, {});
    const sepKeys = Object.keys(separators);
    if (!sepKeys.length) {
        return parseInt(stripped, 10) * (negative ? -1 : 1);
    }
    if (sepKeys.length > 2) {
        return Number.NaN;
    }
    if (sepKeys.length > 1) {
        let sep1 = separators[sepKeys[0]];
        let sep2 = separators[sepKeys[1]];
        if (sep1.lastIdx > sep2.lastIdx) {
            [sep1, sep2] = [sep2, sep1];
        }
        if (sep1.cnt > 1 && sep2.cnt > 1) {
            return Number.NaN;
        }
        if (sep2.cnt > 1) {
            return Number.NaN;
        }
        const [integerPart] = stripped.split(sep2.sep);
        if (!validGrouping(integerPart, sep1.sep)) {
            return Number.NaN;
        }
        return (parseFloat(stripped.split(sep1.sep).join('').replace(sep2.sep, '.')) *
            (negative ? -1 : 1));
    }
    const sep = separators[sepKeys[0]];
    if (sep.cnt > 1) {
        if (!validGrouping(stripped, sep.sep)) {
            return Number.NaN;
        }
        return parseInt(stripped.split(sep.sep).join(''), 10) * (negative ? -1 : 1);
    }
    const groups = stripped.split(sep.sep);
    if (groups[groups.length - 1].length === 3) {
        if (sep.sep !== standardDecSep) {
            return (parseInt(stripped.split(sep.sep).join(''), 10) * (negative ? -1 : 1));
        }
    }
    return parseFloat(stripped.replace(sep.sep, '.')) * (negative ? -1 : 1);
};
exports.multiNumberParse = multiNumberParse;
//# sourceMappingURL=multi-number-parse.js.map