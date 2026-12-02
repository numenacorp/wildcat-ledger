"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runningBalance = void 0;
const runningBalance = (amount) => {
    let runningBalance = amount;
    return {
        decrement: (decrement) => {
            runningBalance -= decrement;
        },
        increment: (increment) => {
            runningBalance += increment;
        },
        amount: () => runningBalance,
    };
};
exports.runningBalance = runningBalance;
//# sourceMappingURL=running-balance.js.map