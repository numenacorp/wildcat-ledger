"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.assoc = exports.ifElse = exports.unless = exports.when = void 0;
const when = (pred, f) => (x) => pred(x) ? f(x) : x;
exports.when = when;
const unless = (pred, f) => (x) => pred(x) ? x : f(x);
exports.unless = unless;
const ifElse = (pred, onTrue, onFalse) => (x) => pred(x) ? onTrue(x) : onFalse(x);
exports.ifElse = ifElse;
const assoc = (key, value, obj) => ({ ...obj, [key]: value });
exports.assoc = assoc;
//# sourceMappingURL=fp.js.map