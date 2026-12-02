"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getGeneralLedgerReportQuery = void 0;
exports.calculateRunningBalance = calculateRunningBalance;
const moment = require("moment");
const AccountingBasis_1 = require("../../../../common/types/AccountingBasis");
function calculateRunningBalance(amount, lastRunningBalance) {
    return amount + lastRunningBalance;
}
const getGeneralLedgerReportQuery = () => {
    return {
        fromDate: moment().startOf('month').format('YYYY-MM-DD'),
        toDate: moment().format('YYYY-MM-DD'),
        basis: AccountingBasis_1.AccountingBasis.Cash,
        numberFormat: {
            noCents: false,
            divideOn1000: false,
        },
        noneZero: false,
        accountsIds: [],
    };
};
exports.getGeneralLedgerReportQuery = getGeneralLedgerReportQuery;
//# sourceMappingURL=_utils.js.map