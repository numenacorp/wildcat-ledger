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
exports.GetRecurringJournals = void 0;
const common_1 = require("@nestjs/common");
const R = require("ramda");
const TransformerInjectable_service_1 = require("../../../Transformer/TransformerInjectable.service");
const DynamicList_service_1 = require("../../../DynamicListing/DynamicList.service");
const RecurringJournal_1 = require("../models/RecurringJournal");
const RecurringJournal_transformer_1 = require("./RecurringJournal.transformer");
let GetRecurringJournals = class GetRecurringJournals {
    constructor(dynamicListService, transformer, recurringJournalModel) {
        this.dynamicListService = dynamicListService;
        this.transformer = transformer;
        this.recurringJournalModel = recurringJournalModel;
    }
    async getRecurringJournals(filterDTO) {
        const _filterDto = {
            sortOrder: 'ASC',
            columnSortBy: 'next_journal_date',
            page: 1,
            pageSize: 12,
            ...filterDTO,
        };
        const filter = this.parseListFilterDTO(_filterDto);
        const dynamicFilter = await this.dynamicListService.dynamicList(this.recurringJournalModel(), filter);
        const { results, pagination } = await this.recurringJournalModel()
            .query()
            .onBuild((builder) => {
            builder.withGraphFetched('entries');
            dynamicFilter.buildQuery()(builder);
            _filterDto?.filterQuery?.(builder);
        })
            .pagination(filter.page - 1, filter.pageSize);
        const data = await this.transformer.transform(results, new RecurringJournal_transformer_1.RecurringJournalTransformer());
        return {
            data,
            pagination,
            filterMeta: dynamicFilter.getResponseMeta(),
        };
    }
    parseListFilterDTO(filterDTO) {
        return R.compose(this.dynamicListService.parseStringifiedFilter)(filterDTO);
    }
};
exports.GetRecurringJournals = GetRecurringJournals;
exports.GetRecurringJournals = GetRecurringJournals = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(RecurringJournal_1.RecurringJournal.name)),
    __metadata("design:paramtypes", [DynamicList_service_1.DynamicListService,
        TransformerInjectable_service_1.TransformerInjectable, Function])
], GetRecurringJournals);
//# sourceMappingURL=GetRecurringJournals.service.js.map