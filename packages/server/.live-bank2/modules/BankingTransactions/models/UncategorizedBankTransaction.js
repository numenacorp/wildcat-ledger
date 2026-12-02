"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UncategorizedBankTransaction = void 0;
const moment = require("moment");
const objection_1 = require("objection");
const TenantBaseModel_1 = require("../../System/models/TenantBaseModel");
const UncategorizedBankTransaction_meta_1 = require("./UncategorizedBankTransaction.meta");
const InjectModelMeta_decorator_1 = require("../../Tenancy/TenancyModels/decorators/InjectModelMeta.decorator");
let UncategorizedBankTransaction = class UncategorizedBankTransaction extends TenantBaseModel_1.TenantBaseModel {
    static get tableName() {
        return 'uncategorized_cashflow_transactions';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get virtualAttributes() {
        return [
            'withdrawal',
            'deposit',
            'isDepositTransaction',
            'isWithdrawalTransaction',
            'isRecognized',
            'isExcluded',
            'isPending',
        ];
    }
    get withdrawal() {
        return this.amount < 0 ? Math.abs(this.amount) : 0;
    }
    get deposit() {
        return this.amount > 0 ? Math.abs(this.amount) : 0;
    }
    get isDepositTransaction() {
        return 0 < this.deposit;
    }
    get isWithdrawalTransaction() {
        return 0 < this.withdrawal;
    }
    get isRecognized() {
        return !!this.recognizedTransactionId;
    }
    get isExcluded() {
        return !!this.excludedAt;
    }
    get isPending() {
        return !!this.pending;
    }
    static get modifiers() {
        return {
            notExcluded(query) {
                query.whereNull('excluded_at');
            },
            excluded(query) {
                query.whereNotNull('excluded_at');
            },
            recognized(query) {
                query.whereNotNull('recognizedTransactionId');
            },
            notRecognized(query) {
                query.whereNull('recognizedTransactionId');
            },
            categorized(query) {
                query.whereNotNull('categorizeRefType');
                query.whereNotNull('categorizeRefId');
            },
            notCategorized(query) {
                query.whereNull('categorizeRefType');
                query.whereNull('categorizeRefId');
            },
            notPending(query) {
                query.where('pending', false);
            },
            pending(query) {
                query.where('pending', true);
            },
            minAmount(query, minAmount) {
                query.where('amount', '>=', minAmount);
            },
            maxAmount(query, maxAmount) {
                query.where('amount', '<=', maxAmount);
            },
            toDate(query, toDate) {
                const dateFormat = 'YYYY-MM-DD';
                const _toDate = moment(toDate).endOf('day').format(dateFormat);
                query.where('date', '<=', _toDate);
            },
            fromDate(query, fromDate) {
                const dateFormat = 'YYYY-MM-DD';
                const _fromDate = moment(fromDate).startOf('day').format(dateFormat);
                query.where('date', '>=', _fromDate);
            },
        };
    }
    static get relationMappings() {
        const { Account } = require('../../Accounts/models/Account.model');
        const { RecognizedBankTransaction, } = require('../../BankingTranasctionsRegonize/models/RecognizedBankTransaction');
        const { MatchedBankTransaction, } = require('../../BankingMatching/models/MatchedBankTransaction');
        return {
            account: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Account,
                join: {
                    from: 'uncategorized_cashflow_transactions.accountId',
                    to: 'accounts.id',
                },
            },
            recognizedTransaction: {
                relation: objection_1.Model.HasOneRelation,
                modelClass: RecognizedBankTransaction,
                join: {
                    from: 'uncategorized_cashflow_transactions.recognizedTransactionId',
                    to: 'recognized_bank_transactions.id',
                },
            },
            matchedBankTransactions: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: MatchedBankTransaction,
                join: {
                    from: 'uncategorized_cashflow_transactions.id',
                    to: 'matched_bank_transactions.uncategorizedTransactionId',
                },
            },
        };
    }
};
exports.UncategorizedBankTransaction = UncategorizedBankTransaction;
exports.UncategorizedBankTransaction = UncategorizedBankTransaction = __decorate([
    (0, InjectModelMeta_decorator_1.InjectModelMeta)(UncategorizedBankTransaction_meta_1.UncategorizedBankTransactionMeta)
], UncategorizedBankTransaction);
//# sourceMappingURL=UncategorizedBankTransaction.js.map