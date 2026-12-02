"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.accumSum = void 0;
const accumSum = (data, callback) => {
    return data.reduce((acc, _data) => {
        const amount = callback(_data);
        return acc + amount;
    }, 0);
};
exports.accumSum = accumSum;
//# sourceMappingURL=accum-sum.js.map