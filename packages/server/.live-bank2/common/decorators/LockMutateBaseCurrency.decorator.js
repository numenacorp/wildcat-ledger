"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.preventMutateBaseCurrencyModels = void 0;
exports.PreventMutateBaseCurrency = PreventMutateBaseCurrency;
exports.getPreventMutateBaseCurrencyModels = getPreventMutateBaseCurrencyModels;
exports.isModelPreventMutateBaseCurrency = isModelPreventMutateBaseCurrency;
exports.getPreventMutateBaseCurrencyModel = getPreventMutateBaseCurrencyModel;
exports.preventMutateBaseCurrencyModels = new Map();
function PreventMutateBaseCurrency() {
    return (target) => {
        target.preventMutateBaseCurrency = true;
        const modelName = target.name;
        exports.preventMutateBaseCurrencyModels.set(modelName, target);
        return target;
    };
}
function getPreventMutateBaseCurrencyModels() {
    return exports.preventMutateBaseCurrencyModels;
}
function isModelPreventMutateBaseCurrency(modelName) {
    return exports.preventMutateBaseCurrencyModels.has(modelName);
}
function getPreventMutateBaseCurrencyModel(modelName) {
    return exports.preventMutateBaseCurrencyModels.get(modelName);
}
//# sourceMappingURL=LockMutateBaseCurrency.decorator.js.map