"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Expense = void 0;
const objection_1 = require("objection");
const moment = require("moment");
const TenantBaseModel_1 = require("../../System/models/TenantBaseModel");
const ExportableModel_decorator_1 = require("../../Export/decorators/ExportableModel.decorator");
const Import_decorator_1 = require("../../Import/decorators/Import.decorator");
const InjectModelMeta_decorator_1 = require("../../Tenancy/TenancyModels/decorators/InjectModelMeta.decorator");
const Expense_meta_1 = require("./Expense.meta");
const InjectModelDefaultViews_decorator_1 = require("../../Views/decorators/InjectModelDefaultViews.decorator");
const constants_1 = require("../constants");
const InjectAttachable_decorator_1 = require("../../Attachments/decorators/InjectAttachable.decorator");
let Expense = class Expense extends TenantBaseModel_1.TenantBaseModel {
    static get tableName() {
        return 'expenses_transactions';
    }
    static get referenceType() {
        return 'Expense';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get virtualAttributes() {
        return [
            'isPublished',
            'unallocatedCostAmount',
            'localAmount',
            'localLandedCostAmount',
            'localUnallocatedCostAmount',
            'localAllocatedCostAmount',
            'billableAmount',
        ];
    }
    get localAmount() {
        return this.totalAmount * this.exchangeRate;
    }
    get localLandedCostAmount() {
        return this.landedCostAmount * this.exchangeRate;
    }
    get localAllocatedCostAmount() {
        return this.allocatedCostAmount * this.exchangeRate;
    }
    get unallocatedCostAmount() {
        return Math.max(this.totalAmount - this.allocatedCostAmount, 0);
    }
    get localUnallocatedCostAmount() {
        return this.unallocatedCostAmount * this.exchangeRate;
    }
    get isPublished() {
        return Boolean(this.publishedAt);
    }
    get billableAmount() {
        return Math.max(this.totalAmount - this.invoicedAmount, 0);
    }
    static get modifiers() {
        return {
            filterByDateRange(query, startDate, endDate) {
                if (startDate) {
                    query.where('date', '>=', startDate);
                }
                if (endDate) {
                    query.where('date', '<=', endDate);
                }
            },
            filterByAmountRange(query, from, to) {
                if (from) {
                    query.where('amount', '>=', from);
                }
                if (to) {
                    query.where('amount', '<=', to);
                }
            },
            filterByExpenseAccount(query, accountId) {
                if (accountId) {
                    query.where('expense_account_id', accountId);
                }
            },
            filterByPaymentAccount(query, accountId) {
                if (accountId) {
                    query.where('payment_account_id', accountId);
                }
            },
            filterByDraft(query) {
                query.where('published_at', null);
            },
            filterByPublished(query) {
                query.whereNot('published_at', null);
            },
            filterByStatus(query, status) {
                switch (status) {
                    case 'draft':
                        query.modify('filterByDraft');
                        break;
                    case 'published':
                    default:
                        query.modify('filterByPublished');
                        break;
                }
            },
            publish(query) {
                query.update({
                    publishedAt: moment().toMySqlDateTime(),
                });
            },
            billable(query) {
                query.where((0, objection_1.raw)('AMOUNT > INVOICED_AMOUNT'));
            },
        };
    }
    static get relationMappings() {
        const { Account } = require('../../Accounts/models/Account.model');
        const { ExpenseCategory } = require('./ExpenseCategory.model');
        const { Document } = require('../../ChromiumlyTenancy/models/Document');
        const { Branch } = require('../../Branches/models/Branch.model');
        const { MatchedBankTransaction, } = require('../../BankingMatching/models/MatchedBankTransaction');
        return {
            paymentAccount: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Account,
                join: {
                    from: 'expenses_transactions.paymentAccountId',
                    to: 'accounts.id',
                },
            },
            categories: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: ExpenseCategory,
                join: {
                    from: 'expenses_transactions.id',
                    to: 'expense_transaction_categories.expenseId',
                },
                filter: (query) => {
                    query.orderBy('index', 'ASC');
                },
            },
            branch: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Branch,
                join: {
                    from: 'expenses_transactions.branchId',
                    to: 'branches.id',
                },
            },
            attachments: {
                relation: objection_1.Model.ManyToManyRelation,
                modelClass: Document,
                join: {
                    from: 'expenses_transactions.id',
                    through: {
                        from: 'document_links.modelId',
                        to: 'document_links.documentId',
                    },
                    to: 'documents.id',
                },
                filter(query) {
                    query.where('model_ref', 'Expense');
                },
            },
            matchedBankTransaction: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: MatchedBankTransaction,
                join: {
                    from: 'expenses_transactions.id',
                    to: 'matched_bank_transactions.referenceId',
                },
                filter(query) {
                    query.where('reference_type', 'Expense');
                },
            },
        };
    }
    static get searchRoles() {
        return [
            { fieldKey: 'reference_no', comparator: 'contains' },
            { condition: 'or', fieldKey: 'amount', comparator: 'equals' },
        ];
    }
    static get preventMutateBaseCurrency() {
        return true;
    }
};
exports.Expense = Expense;
exports.Expense = Expense = __decorate([
    (0, InjectAttachable_decorator_1.InjectAttachable)(),
    (0, ExportableModel_decorator_1.ExportableModel)(),
    (0, Import_decorator_1.ImportableModel)(),
    (0, InjectModelMeta_decorator_1.InjectModelMeta)(Expense_meta_1.ExpenseMeta),
    (0, InjectModelDefaultViews_decorator_1.InjectModelDefaultViews)(constants_1.ExpenseDefaultViews)
], Expense);
//# sourceMappingURL=Expense.model.js.map