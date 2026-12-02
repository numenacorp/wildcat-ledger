"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AccountTransaction = void 0;
const objection_1 = require("objection");
const moment = require("moment");
const lodash_1 = require("lodash");
const Model_1 = require("../../../models/Model");
const utils_1 = require("../../BankingTransactions/utils");
const AccountingBasis_1 = require("../../../common/types/AccountingBasis");
class AccountTransaction extends Model_1.BaseModel {
    static get tableName() {
        return 'accounts_transactions';
    }
    get timestamps() {
        return ['createdAt'];
    }
    static get virtualAttributes() {
        return ['referenceTypeFormatted', 'creditLocal', 'debitLocal'];
    }
    get creditLocal() {
        return this.credit * this.exchangeRate;
    }
    get debitLocal() {
        return this.debit * this.exchangeRate;
    }
    get referenceTypeFormatted() {
        return (0, utils_1.getTransactionTypeLabel)(this.referenceType, this.transactionType);
    }
    static get modifiers() {
        return {
            filterAccounts(query, accountsIds) {
                if (Array.isArray(accountsIds) && accountsIds.length > 0) {
                    query.whereIn('account_id', accountsIds);
                }
            },
            filterTransactionTypes(query, types) {
                if (Array.isArray(types) && types.length > 0) {
                    query.whereIn('reference_type', types);
                }
                else if (typeof types === 'string') {
                    query.where('reference_type', types);
                }
            },
            filterDateRange(query, startDate, endDate, type = 'day') {
                const dateFormat = 'YYYY-MM-DD';
                const fromDate = moment(startDate).startOf(type).format(dateFormat);
                const toDate = moment(endDate).endOf(type).format(dateFormat);
                if (startDate) {
                    query.where('date', '>=', fromDate);
                }
                if (endDate) {
                    query.where('date', '<=', toDate);
                }
            },
            filterAmountRange(query, fromAmount, toAmount) {
                if (fromAmount) {
                    query.andWhere((q) => {
                        q.where('credit', '>=', fromAmount);
                        q.orWhere('debit', '>=', fromAmount);
                    });
                }
                if (toAmount) {
                    query.andWhere((q) => {
                        q.where('credit', '<=', toAmount);
                        q.orWhere('debit', '<=', toAmount);
                    });
                }
            },
            sumationCreditDebit(query) {
                query.select(['accountId']);
                query.sum('credit as credit');
                query.sum('debit as debit');
                query.groupBy('account_id');
            },
            filterContactType(query, contactType) {
                query.where('contact_type', contactType);
            },
            filterContactIds(query, contactIds) {
                query.whereIn('contact_id', contactIds);
            },
            openingBalance(query, fromDate) {
                query.modify('filterDateRange', null, fromDate);
                query.modify('sumationCreditDebit');
            },
            closingBalance(query, toDate) {
                query.modify('filterDateRange', null, toDate);
                query.modify('sumationCreditDebit');
            },
            contactsOpeningBalance(query, openingDate, receivableAccounts, customersIds) {
                query.modify('filterDateRange', null, openingDate);
                query.whereNot('contactId', null);
                query.whereIn('accountId', (0, lodash_1.castArray)(receivableAccounts));
                if (!(0, lodash_1.isEmpty)(customersIds)) {
                    query.whereIn('contactId', (0, lodash_1.castArray)(customersIds));
                }
                query.groupBy('contactId');
                query.sum('credit as credit');
                query.sum('debit as debit');
                query.select('contactId');
            },
            creditDebitSummation(query) {
                query.sum('credit as credit');
                query.sum('debit as debit');
            },
            groupByDateFormat(query, groupType = 'month') {
                const groupBy = {
                    day: '%Y-%m-%d',
                    month: '%Y-%m',
                    year: '%Y',
                };
                const dateFormat = groupBy[groupType];
                query.select((0, objection_1.raw)(`DATE_FORMAT(DATE, '${dateFormat}')`).as('date'));
                query.groupByRaw(`DATE_FORMAT(DATE, '${dateFormat}')`);
            },
            filterByBranches(query, branchesIds) {
                const formattedBranchesIds = (0, lodash_1.castArray)(branchesIds);
                query.whereIn('branchId', formattedBranchesIds);
            },
            filterByProjects(query, projectsIds) {
                const formattedProjectsIds = (0, lodash_1.castArray)(projectsIds);
                query.whereIn('projectId', formattedProjectsIds);
            },
            filterByReference(query, referenceId, referenceType) {
                query.where('reference_id', referenceId);
                query.where('reference_type', referenceType);
            },
            filterByBasis(query, basis) {
                if (basis === AccountingBasis_1.AccountingBasis.Cash) {
                    query.where((builder) => {
                        builder.where('basis', AccountingBasis_1.AccountingBasis.Cash).orWhereNull('basis');
                    });
                }
                else if (basis === AccountingBasis_1.AccountingBasis.Accrual) {
                    query.where((builder) => {
                        builder
                            .where('basis', AccountingBasis_1.AccountingBasis.Accrual)
                            .orWhereNull('basis');
                    });
                }
            },
        };
    }
    static get relationMappings() {
        const { Account } = require('./Account.model');
        const { Contact } = require('../../Contacts/models/Contact');
        return {
            account: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Account,
                join: {
                    from: 'accounts_transactions.accountId',
                    to: 'accounts.id',
                },
            },
            contact: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Contact,
                join: {
                    from: 'accounts_transactions.contactId',
                    to: 'contacts.id',
                },
            },
        };
    }
    static get preventMutateBaseCurrency() {
        return true;
    }
}
exports.AccountTransaction = AccountTransaction;
//# sourceMappingURL=AccountTransaction.model.js.map