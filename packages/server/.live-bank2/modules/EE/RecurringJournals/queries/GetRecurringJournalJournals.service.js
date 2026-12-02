"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetRecurringJournalJournals = void 0;
const common_1 = require("@nestjs/common");
const ManualJournal_1 = require("../../../ManualJournals/models/ManualJournal");
const ManualJournalTransformer_1 = require("../../../ManualJournals/queries/ManualJournalTransformer");
const TransformerInjectable_service_1 = require("../../../Transformer/TransformerInjectable.service");
let GetRecurringJournalJournals = class GetRecurringJournalJournals {
    constructor(transformer, manualJournalModel) {
        this.transformer = transformer;
        this.manualJournalModel = manualJournalModel;
    }
    async getRecurringJournalJournals(recurringJournalId, query) {
        const page = query.page || 1;
        const pageSize = query.pageSize || 12;
        const { results, pagination } = await this.manualJournalModel()
            .query()
            .where('recurring_journal_id', recurringJournalId)
            .withGraphFetched('entries.account')
            .withGraphFetched('entries.contact')
            .withGraphFetched('entries.branch')
            .withGraphFetched('entries.trackingCategories')
            .orderBy('date', 'DESC')
            .orderBy('id', 'DESC')
            .pagination(page - 1, pageSize);
        const data = await this.transformer.transform(results, new ManualJournalTransformer_1.ManualJournalTransfromer());
        return { data, pagination };
    }
};
exports.GetRecurringJournalJournals = GetRecurringJournalJournals;
exports.GetRecurringJournalJournals = GetRecurringJournalJournals = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(ManualJournal_1.ManualJournal.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable, Function])
], GetRecurringJournalJournals);
//# sourceMappingURL=GetRecurringJournalJournals.service.js.map