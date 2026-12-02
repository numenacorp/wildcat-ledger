"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.transformPlaidTrxsToCashflowCreate = exports.transformPlaidAccountToCreateAccount = void 0;
const plaid_1 = require("plaid");
const accounts_1 = require("../../constants/accounts");
const getAccountTypeFromPlaidAccountType = (plaidAccountType) => {
    if (plaidAccountType === plaid_1.AccountType.Credit) {
        return accounts_1.ACCOUNT_TYPE.CREDIT_CARD;
    }
    return accounts_1.ACCOUNT_TYPE.BANK;
};
const transformPlaidAccountToCreateAccount = (item, institution, plaidAccount) => {
    return {
        name: `${institution.name} - ${plaidAccount.name}`,
        code: '',
        description: plaidAccount.official_name,
        currencyCode: plaidAccount.balances.iso_currency_code,
        accountType: getAccountTypeFromPlaidAccountType(plaidAccount.type),
        active: true,
        bankBalance: plaidAccount.balances.current,
        accountMask: plaidAccount.mask,
        plaidAccountId: plaidAccount.account_id,
        plaidItemId: item.item_id,
    };
};
exports.transformPlaidAccountToCreateAccount = transformPlaidAccountToCreateAccount;
const UNCATEGORIZED_TRANSACTION_VARCHAR_MAX_LENGTH = 255;
const truncateTransactionString = (value) => {
    if (value === null || value === undefined) {
        return;
    }
    return Array.from(value)
        .slice(0, UNCATEGORIZED_TRANSACTION_VARCHAR_MAX_LENGTH)
        .join('');
};
const transformPlaidTrxsToCashflowCreate = (cashflowAccountId, plaidTranasction) => {
    return {
        date: plaidTranasction.date,
        amount: -1 * plaidTranasction.amount,
        description: plaidTranasction.name,
        payee: truncateTransactionString(plaidTranasction.payment_meta?.payee),
        currencyCode: plaidTranasction.iso_currency_code,
        accountId: cashflowAccountId,
        referenceNo: truncateTransactionString(plaidTranasction.payment_meta?.reference_number),
        plaidTransactionId: plaidTranasction.transaction_id,
        pending: plaidTranasction.pending,
        pendingPlaidTransactionId: plaidTranasction.pending_transaction_id,
    };
};
exports.transformPlaidTrxsToCashflowCreate = transformPlaidTrxsToCashflowCreate;
//# sourceMappingURL=utils.js.map