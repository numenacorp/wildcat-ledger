"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.transactionIncrement = void 0;
const transactionIncrement = (s) => s.replace(/([0-8]|\d?9+)?$/, (e) => ++e);
exports.transactionIncrement = transactionIncrement;
//# sourceMappingURL=transaction-increment.js.map