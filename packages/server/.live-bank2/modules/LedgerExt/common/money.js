"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.centsToNumber = exports.isDecimal = void 0;
exports.parseDecimal = parseDecimal;
exports.divideRounded = divideRounded;
exports.toCents = toCents;
exports.fromCents = fromCents;
exports.lineCents = lineCents;
exports.shareOut = shareOut;
const MAX_DECIMALS = 6;
const DECIMAL = new RegExp(`^(-?)(\\d{1,12})(?:\\.(\\d{1,${MAX_DECIMALS}}))?$`);
const abs = (value) => (value < 0n ? -value : value);
const sign = (value) => value > 0n ? 1n : value < 0n ? -1n : 0n;
const isDecimal = (text) => typeof text === 'string' && DECIMAL.test(text.trim());
exports.isDecimal = isDecimal;
function parseDecimal(text) {
    const match = DECIMAL.exec(text.trim());
    if (!match) {
        throw new Error(`"${text}" is not a decimal with up to ${MAX_DECIMALS} decimals.`);
    }
    const [, negative, whole, fraction = ''] = match;
    const value = BigInt(whole + fraction);
    return { value: negative ? -value : value, scale: fraction.length };
}
function divideRounded(numerator, denominator) {
    if (denominator === 0n)
        throw new Error('Division by zero.');
    const negative = sign(numerator) * sign(denominator) < 0n;
    const quotient = (abs(numerator) * 2n + abs(denominator)) / (abs(denominator) * 2n);
    return negative ? -quotient : quotient;
}
function toCents(text) {
    const { value, scale } = parseDecimal(text);
    return divideRounded(value * 100n, 10n ** BigInt(scale));
}
function fromCents(cents) {
    const absolute = abs(cents);
    const fraction = (absolute % 100n).toString().padStart(2, '0');
    return `${cents < 0n ? '-' : ''}${absolute / 100n}.${fraction}`;
}
const centsToNumber = (cents) => Number(cents) / 100;
exports.centsToNumber = centsToNumber;
function lineCents(rate, quantity) {
    const r = parseDecimal(rate);
    const q = parseDecimal(quantity);
    return divideRounded(r.value * q.value * 100n, 10n ** BigInt(r.scale + q.scale));
}
function shareOut(cents, weights) {
    const whole = weights.reduce((total, weight) => total + weight, 0n);
    if (whole === 0n || weights.length === 0)
        return weights.map(() => 0n);
    const parts = weights.map((weight, index) => {
        const numerator = cents * weight;
        let share = numerator / whole;
        if (numerator % whole !== 0n && numerator < 0n !== whole < 0n)
            share -= 1n;
        return { index, share, lost: abs(numerator - share * whole) };
    });
    let left = cents - parts.reduce((total, part) => total + part.share, 0n);
    const shares = parts.map((part) => part.share);
    for (const part of [...parts].sort((a, b) => a.lost === b.lost ? a.index - b.index : a.lost < b.lost ? 1 : -1)) {
        if (left === 0n)
            break;
        shares[part.index] += 1n;
        left -= 1n;
    }
    return shares;
}
//# sourceMappingURL=money.js.map