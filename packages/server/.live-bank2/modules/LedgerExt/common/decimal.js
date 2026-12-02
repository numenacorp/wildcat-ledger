"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toThousandths = toThousandths;
exports.fromThousandths = fromThousandths;
exports.netDebit = netDebit;
exports.sumDecimals = sumDecimals;
const SCALE = 3;
const FACTOR = 10n ** BigInt(SCALE);
function toThousandths(value) {
    const text = typeof value === 'number' ? value.toFixed(SCALE) : value.trim();
    const match = /^(-?)(\d+)(?:\.(\d{1,3}))?$/.exec(text);
    if (!match) {
        throw new Error(`"${value}" is not a decimal amount with up to 3 decimals.`);
    }
    const [, sign, whole, fraction = ''] = match;
    const thousandths = BigInt(whole) * FACTOR + BigInt(fraction.padEnd(SCALE, '0'));
    return sign === '-' ? -thousandths : thousandths;
}
function fromThousandths(value) {
    const negative = value < 0n;
    const absolute = negative ? -value : value;
    const whole = absolute / FACTOR;
    let fraction = (absolute % FACTOR).toString().padStart(SCALE, '0');
    if (fraction.endsWith('0'))
        fraction = fraction.slice(0, 2);
    return `${negative ? '-' : ''}${whole}.${fraction}`;
}
function netDebit(debit, credit) {
    return fromThousandths(toThousandths(debit) - toThousandths(credit));
}
function sumDecimals(values) {
    return fromThousandths(values.reduce((total, value) => total + toThousandths(value), 0n));
}
//# sourceMappingURL=decimal.js.map