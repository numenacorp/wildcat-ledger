"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ManualJournal = void 0;
const objection_1 = require("objection");
const TenantBaseModel_1 = require("../../System/models/TenantBaseModel");
const ExportableModel_decorator_1 = require("../../Export/decorators/ExportableModel.decorator");
const InjectModelMeta_decorator_1 = require("../../Tenancy/TenancyModels/decorators/InjectModelMeta.decorator");
const ManualJournal_meta_1 = require("./ManualJournal.meta");
const sanitizeSortDirection_1 = require("../../DynamicListing/DynamicFilter/sanitizeSortDirection");
const Import_decorator_1 = require("../../Import/decorators/Import.decorator");
const InjectModelDefaultViews_decorator_1 = require("../../Views/decorators/InjectModelDefaultViews.decorator");
const constants_1 = require("../constants");
const InjectAttachable_decorator_1 = require("../../Attachments/decorators/InjectAttachable.decorator");
let ManualJournal = class ManualJournal extends TenantBaseModel_1.TenantBaseModel {
    static get tableName() {
        return 'manual_journals';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get virtualAttributes() {
        return ['isPublished', 'amountFormatted'];
    }
    get isPublished() {
        return !!this.publishedAt;
    }
    static get modifiers() {
        return {
            sortByStatus(query, order) {
                const dir = (0, sanitizeSortDirection_1.sanitizeSortDirection)(order);
                query.orderByRaw(`PUBLISHED_AT IS NULL ${dir}`);
            },
            filterByDraft(query) {
                query.whereNull('publishedAt');
            },
            filterByPublished(query) {
                query.whereNotNull('publishedAt');
            },
            filterByStatus(query, filterType) {
                switch (filterType) {
                    case 'draft':
                        query.modify('filterByDraft');
                        break;
                    case 'published':
                    default:
                        query.modify('filterByPublished');
                        break;
                }
            },
        };
    }
    static get relationMappings() {
        const { AccountTransaction, } = require('../../Accounts/models/AccountTransaction.model');
        const { ManualJournalEntry } = require('./ManualJournalEntry');
        const { Document } = require('../../ChromiumlyTenancy/models/Document');
        const { MatchedBankTransaction, } = require('../../BankingMatching/models/MatchedBankTransaction');
        return {
            entries: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: ManualJournalEntry,
                join: {
                    from: 'manual_journals.id',
                    to: 'manual_journals_entries.manualJournalId',
                },
                filter(query) {
                    query.orderBy('index', 'ASC');
                },
            },
            transactions: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: AccountTransaction,
                join: {
                    from: 'manual_journals.id',
                    to: 'accounts_transactions.referenceId',
                },
                filter: (query) => {
                    query.where('referenceType', 'Journal');
                },
            },
            attachments: {
                relation: objection_1.Model.ManyToManyRelation,
                modelClass: Document,
                join: {
                    from: 'manual_journals.id',
                    through: {
                        from: 'document_links.modelId',
                        to: 'document_links.documentId',
                    },
                    to: 'documents.id',
                },
                filter(query) {
                    query.where('model_ref', 'ManualJournal');
                },
            },
            matchedBankTransaction: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: MatchedBankTransaction,
                join: {
                    from: 'manual_journals.id',
                    to: 'matched_bank_transactions.referenceId',
                },
                filter(query) {
                    query.where('reference_type', 'ManualJournal');
                },
            },
        };
    }
    static get searchRoles() {
        return [
            { fieldKey: 'journal_number', comparator: 'contains' },
            { condition: 'or', fieldKey: 'reference', comparator: 'contains' },
            { condition: 'or', fieldKey: 'amount', comparator: 'equals' },
        ];
    }
    static get preventMutateBaseCurrency() {
        return true;
    }
};
exports.ManualJournal = ManualJournal;
exports.ManualJournal = ManualJournal = __decorate([
    (0, InjectAttachable_decorator_1.InjectAttachable)(),
    (0, ExportableModel_decorator_1.ExportableModel)(),
    (0, Import_decorator_1.ImportableModel)(),
    (0, InjectModelMeta_decorator_1.InjectModelMeta)(ManualJournal_meta_1.ManualJournalMeta),
    (0, InjectModelDefaultViews_decorator_1.InjectModelDefaultViews)(constants_1.ManualJournalDefaultViews)
], ManualJournal);
//# sourceMappingURL=ManualJournal.js.map