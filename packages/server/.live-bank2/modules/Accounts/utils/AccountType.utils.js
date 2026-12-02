"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AccountTypesUtils = void 0;
const lodash_1 = require("lodash");
const Accounts_constants_1 = require("../Accounts.constants");
class AccountTypesUtils {
    static getList() {
        return Accounts_constants_1.ACCOUNT_TYPES;
    }
    static getTypesByRootType(rootType) {
        return Accounts_constants_1.ACCOUNT_TYPES.filter((type) => type.rootType === rootType);
    }
    static getType(key, accessor) {
        const type = Accounts_constants_1.ACCOUNT_TYPES.find((type) => type.key === key);
        if (accessor) {
            return (0, lodash_1.get)(type, accessor);
        }
        return type;
    }
    static getTypesByParentType(parentType) {
        return Accounts_constants_1.ACCOUNT_TYPES.filter((type) => type.parentType === parentType);
    }
    static getTypesByNormal(normal) {
        return Accounts_constants_1.ACCOUNT_TYPES.filter((type) => type.normal === normal);
    }
    static isRootTypeEqualsKey(key, rootType) {
        return Accounts_constants_1.ACCOUNT_TYPES.some((type) => {
            const isType = type.key === key;
            const isRootType = type.rootType === rootType;
            return isType && isRootType;
        });
    }
    static isParentTypeEqualsKey(key, parentType) {
        return Accounts_constants_1.ACCOUNT_TYPES.some((type) => {
            const isType = type.key === key;
            const isParentType = type.parentType === parentType;
            return isType && isParentType;
        });
    }
    static isTypeBalanceSheet(key) {
        return Accounts_constants_1.ACCOUNT_TYPES.some((type) => {
            const isType = type.key === key;
            return isType && type.balanceSheet;
        });
    }
    static isTypePLSheet(key) {
        return Accounts_constants_1.ACCOUNT_TYPES.some((type) => {
            const isType = type.key === key;
            return isType && type.incomeSheet;
        });
    }
}
exports.AccountTypesUtils = AccountTypesUtils;
//# sourceMappingURL=AccountType.utils.js.map