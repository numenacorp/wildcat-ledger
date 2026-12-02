"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mergeSalesTaxLiabilityQueryWithDefaults = exports.getSalesTaxLiabilityDefaultQuery = void 0;
const moment = require("moment");
const lodash_1 = require("lodash");
const AccountingBasis_1 = require("../../../../common/types/AccountingBasis");
const getSalesTaxLiabilityDefaultQuery = () => ({
    fromDate: moment().startOf('month').format('YYYY-MM-DD'),
    toDate: moment().format('YYYY-MM-DD'),
    basis: AccountingBasis_1.AccountingBasis.Cash,
    numberFormat: {},
});
exports.getSalesTaxLiabilityDefaultQuery = getSalesTaxLiabilityDefaultQuery;
const mergeSalesTaxLiabilityQueryWithDefaults = (query) => {
    return (0, lodash_1.merge)((0, exports.getSalesTaxLiabilityDefaultQuery)(), query);
};
exports.mergeSalesTaxLiabilityQueryWithDefaults = mergeSalesTaxLiabilityQueryWithDefaults;
//# sourceMappingURL=utils.js.map