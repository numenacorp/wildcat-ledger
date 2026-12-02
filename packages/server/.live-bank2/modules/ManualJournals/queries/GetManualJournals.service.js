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
exports.GetManualJournals = void 0;
const R = require("ramda");
const ManualJournalTransformer_1 = require("./ManualJournalTransformer");
const common_1 = require("@nestjs/common");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const DynamicList_service_1 = require("../../DynamicListing/DynamicList.service");
const ManualJournal_1 = require("../models/ManualJournal");
let GetManualJournals = class GetManualJournals {
    constructor(dynamicListService, transformer, manualJournalModel) {
        this.dynamicListService = dynamicListService;
        this.transformer = transformer;
        this.manualJournalModel = manualJournalModel;
        this.parseListFilterDTO = (filterDTO) => {
            return R.compose(this.dynamicListService.parseStringifiedFilter)(filterDTO);
        };
        this.getManualJournals = async (filterDTO) => {
            const _filterDto = {
                sortOrder: 'desc',
                columnSortBy: 'created_at',
                page: 1,
                pageSize: 12,
                ...filterDTO,
            };
            const filter = this.parseListFilterDTO(_filterDto);
            const dynamicService = await this.dynamicListService.dynamicList(this.manualJournalModel(), filter);
            const { results, pagination } = await this.manualJournalModel()
                .query()
                .onBuild((builder) => {
                dynamicService.buildQuery()(builder);
                builder.withGraphFetched('entries.account');
            })
                .pagination(filter.page - 1, filter.pageSize);
            const data = await this.transformer.transform(results, new ManualJournalTransformer_1.ManualJournalTransfromer());
            return {
                data,
                pagination,
                filterMeta: dynamicService.getResponseMeta(),
            };
        };
    }
};
exports.GetManualJournals = GetManualJournals;
exports.GetManualJournals = GetManualJournals = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(ManualJournal_1.ManualJournal.name)),
    __metadata("design:paramtypes", [DynamicList_service_1.DynamicListService,
        TransformerInjectable_service_1.TransformerInjectable, Function])
], GetManualJournals);
//# sourceMappingURL=GetManualJournals.service.js.map