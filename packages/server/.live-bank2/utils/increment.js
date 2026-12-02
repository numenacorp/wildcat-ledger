"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.increment = void 0;
const increment = (n = 0) => {
    let counter = n;
    return () => {
        counter += 1;
        return counter;
    };
};
exports.increment = increment;
//# sourceMappingURL=increment.js.map