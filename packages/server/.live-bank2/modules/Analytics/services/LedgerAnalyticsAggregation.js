"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.aggregateFinancialTotals = exports.getSignedAmount = exports.LIABILITY_ACCOUNT_TYPES = exports.ASSET_ACCOUNT_TYPES = exports.getAccountTypeMeta = void 0;
const accounts_1 = require("../../../constants/accounts");
const accountTypesMap = new Map(accounts_1.ACCOUNT_TYPES.map((type) => [
    type.key,
    { rootType: type.rootType, normal: type.normal },
]));
const getAccountTypeMeta = (accountType) => {
    return accountTypesMap.get(accountType);
};
exports.getAccountTypeMeta = getAccountTypeMeta;
exports.ASSET_ACCOUNT_TYPES = accounts_1.ACCOUNT_TYPES.filter((t) => t.rootType === accounts_1.ACCOUNT_ROOT_TYPE.ASSET).map((t) => t.key);
exports.LIABILITY_ACCOUNT_TYPES = accounts_1.ACCOUNT_TYPES.filter((t) => t.rootType === accounts_1.ACCOUNT_ROOT_TYPE.LIABILITY).map((t) => t.key);
const getSignedAmount = (credit, debit, accountNormal) => {
    return accountNormal === 'credit' ? credit - debit : debit - credit;
};
exports.getSignedAmount = getSignedAmount;
const aggregateFinancialTotals = (rows) => {
    const totals = new Map();
    rows.forEach((row) => {
        const typeMeta = accountTypesMap.get(row.accountType);
        if (!typeMeta)
            return;
        if (!row.active)
            return;
        if (typeMeta.rootType !== accounts_1.ACCOUNT_ROOT_TYPE.ASSET &&
            typeMeta.rootType !== accounts_1.ACCOUNT_ROOT_TYPE.LIABILITY) {
            return;
        }
        const signed = (0, exports.getSignedAmount)(row.credit, row.debit, row.accountNormal);
        const orgTotals = totals.get(row.organizationId) ?? {
            totalAssets: 0,
            totalLiabilities: 0,
        };
        if (typeMeta.rootType === accounts_1.ACCOUNT_ROOT_TYPE.ASSET) {
            orgTotals.totalAssets += signed;
        }
        else {
            orgTotals.totalLiabilities += signed;
        }
        totals.set(row.organizationId, orgTotals);
    });
    return totals;
};
exports.aggregateFinancialTotals = aggregateFinancialTotals;
//# sourceMappingURL=LedgerAnalyticsAggregation.js.map