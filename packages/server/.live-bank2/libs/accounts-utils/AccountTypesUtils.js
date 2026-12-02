"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AccountTypesUtils = void 0;
const lodash_1 = require("lodash");
const accounts_1 = require("../../constants/accounts");
class AccountTypesUtils {
    static getList() {
        return accounts_1.ACCOUNT_TYPES;
    }
    static getTypesByRootType(rootType) {
        return accounts_1.ACCOUNT_TYPES.filter((type) => type.rootType === rootType);
    }
    static getType(key, accessor) {
        const type = accounts_1.ACCOUNT_TYPES.find((type) => type.key === key);
        if (accessor) {
            return (0, lodash_1.get)(type, accessor);
        }
        return type;
    }
    static getTypesByParentType(parentType) {
        return accounts_1.ACCOUNT_TYPES.filter((type) => type.parentType === parentType);
    }
    static getTypesByNormal(normal) {
        return accounts_1.ACCOUNT_TYPES.filter((type) => type.normal === normal);
    }
    static isRootTypeEqualsKey(key, rootType) {
        return accounts_1.ACCOUNT_TYPES.some((type) => {
            const isType = type.key === key;
            const isRootType = type.rootType === rootType;
            return isType && isRootType;
        });
    }
    static isParentTypeEqualsKey(key, parentType) {
        return accounts_1.ACCOUNT_TYPES.some((type) => {
            const isType = type.key === key;
            const isParentType = type.parentType === parentType;
            return isType && isParentType;
        });
    }
    static isTypeBalanceSheet(key) {
        return accounts_1.ACCOUNT_TYPES.some((type) => {
            const isType = type.key === key;
            return isType && type.balanceSheet;
        });
    }
    static isTypePLSheet(key) {
        return accounts_1.ACCOUNT_TYPES.some((type) => {
            const isType = type.key === key;
            return isType && type.incomeSheet;
        });
    }
}
exports.AccountTypesUtils = AccountTypesUtils;
//# sourceMappingURL=AccountTypesUtils.js.map