"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.allPassedConditionsPass = void 0;
const R = require("ramda");
const allPassedConditionsPass = (condsPairFilters) => {
    const filterCallbacks = condsPairFilters
        .filter((cond) => cond[0])
        .map((cond) => cond[1]);
    return R.allPass(filterCallbacks);
};
exports.allPassedConditionsPass = allPassedConditionsPass;
//# sourceMappingURL=all-conditions-passed.js.map