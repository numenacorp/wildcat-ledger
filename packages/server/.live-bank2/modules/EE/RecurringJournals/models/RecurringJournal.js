"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecurringJournal = void 0;
const objection_1 = require("objection");
const lodash_1 = require("lodash");
const TenantBaseModel_1 = require("../../../System/models/TenantBaseModel");
const InjectModelMeta_decorator_1 = require("../../../Tenancy/TenancyModels/decorators/InjectModelMeta.decorator");
const InjectModelDefaultViews_decorator_1 = require("../../../Views/decorators/InjectModelDefaultViews.decorator");
const sanitizeSortDirection_1 = require("../../../DynamicListing/DynamicFilter/sanitizeSortDirection");
const RecurringJournal_meta_1 = require("./RecurringJournal.meta");
const constants_1 = require("../constants");
const RecurringJournal_types_1 = require("../RecurringJournal.types");
let RecurringJournal = class RecurringJournal extends TenantBaseModel_1.TenantBaseModel {
    static get tableName() {
        return 'recurring_journals';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get virtualAttributes() {
        return ['isActive', 'isPaused', 'isCompleted', 'amount'];
    }
    get isActive() {
        return this.status === RecurringJournal_types_1.RecurringJournalStatus.Active;
    }
    get isPaused() {
        return this.status === RecurringJournal_types_1.RecurringJournalStatus.Paused;
    }
    get isCompleted() {
        return this.status === RecurringJournal_types_1.RecurringJournalStatus.Completed;
    }
    get amount() {
        return (0, lodash_1.sumBy)(this.entries || [], (entry) => Number(entry.debit) || 0);
    }
    static get modifiers() {
        return {
            active(query) {
                query.where('status', RecurringJournal_types_1.RecurringJournalStatus.Active);
            },
            paused(query) {
                query.where('status', RecurringJournal_types_1.RecurringJournalStatus.Paused);
            },
            completed(query) {
                query.where('status', RecurringJournal_types_1.RecurringJournalStatus.Completed);
            },
            due(query, today) {
                query.where('status', RecurringJournal_types_1.RecurringJournalStatus.Active);
                query.where('next_journal_date', '<=', today);
            },
            filterByStatus(query, status) {
                query.where('status', status);
            },
            sortByStatus(query, order) {
                const direction = (0, sanitizeSortDirection_1.sanitizeSortDirection)(order);
                query.orderByRaw(`CASE status
            WHEN 'active' THEN 1
            WHEN 'paused' THEN 2
            WHEN 'completed' THEN 3
            ELSE 4
          END ${direction}`);
            },
        };
    }
    static get relationMappings() {
        const { ManualJournal, } = require('../../../ManualJournals/models/ManualJournal');
        const { RecurringJournalEntry } = require('./RecurringJournalEntry');
        return {
            entries: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: RecurringJournalEntry,
                join: {
                    from: 'recurring_journals.id',
                    to: 'recurring_journal_entries.recurringJournalId',
                },
                filter(builder) {
                    builder.orderBy('index', 'ASC');
                },
            },
            journals: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: ManualJournal,
                join: {
                    from: 'recurring_journals.id',
                    to: 'manual_journals.recurringJournalId',
                },
                filter(builder) {
                    builder.orderBy('date', 'DESC');
                },
            },
        };
    }
    static get searchable() {
        return true;
    }
    static get searchRoles() {
        return [{ fieldKey: 'profile_name', comparator: 'contains' }];
    }
};
exports.RecurringJournal = RecurringJournal;
exports.RecurringJournal = RecurringJournal = __decorate([
    (0, InjectModelMeta_decorator_1.InjectModelMeta)(RecurringJournal_meta_1.RecurringJournalMeta),
    (0, InjectModelDefaultViews_decorator_1.InjectModelDefaultViews)(constants_1.RecurringJournalDefaultViews)
], RecurringJournal);
//# sourceMappingURL=RecurringJournal.js.map