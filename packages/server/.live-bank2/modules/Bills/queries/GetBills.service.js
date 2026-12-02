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
exports.GetBillsService = void 0;
const common_1 = require("@nestjs/common");
const R = require("ramda");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const DynamicList_service_1 = require("../../DynamicListing/DynamicList.service");
const Bill_1 = require("../models/Bill");
const Bill_transformer_1 = require("./Bill.transformer");
let GetBillsService = class GetBillsService {
    constructor(transformer, dynamicListService, billModel) {
        this.transformer = transformer;
        this.dynamicListService = dynamicListService;
        this.billModel = billModel;
    }
    async getBills(filterDTO) {
        const _filterDto = {
            page: 1,
            pageSize: 12,
            sortOrder: 'desc',
            columnSortBy: 'created_at',
            ...filterDTO,
        };
        const filter = this.parseListFilterDTO(_filterDto);
        const dynamicFilter = await this.dynamicListService.dynamicList(this.billModel(), filter);
        const { results, pagination } = await this.billModel()
            .query()
            .onBuild((builder) => {
            builder.withGraphFetched('vendor');
            builder.withGraphFetched('entries.item');
            dynamicFilter.buildQuery()(builder);
            if (_filterDto?.filterQuery) {
                _filterDto?.filterQuery(builder);
            }
        })
            .pagination(filter.page - 1, filter.pageSize);
        const data = await this.transformer.transform(results, new Bill_transformer_1.BillTransformer());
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
exports.GetBillsService = GetBillsService;
exports.GetBillsService = GetBillsService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(Bill_1.Bill.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable,
        DynamicList_service_1.DynamicListService, Function])
], GetBillsService);
//# sourceMappingURL=GetBills.service.js.map