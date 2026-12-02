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
exports.GetSaleEstimatesService = void 0;
const R = require("ramda");
const SaleEstimate_transformer_1 = require("./SaleEstimate.transformer");
const DynamicList_service_1 = require("../../DynamicListing/DynamicList.service");
const SaleEstimate_1 = require("../models/SaleEstimate");
const common_1 = require("@nestjs/common");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
let GetSaleEstimatesService = class GetSaleEstimatesService {
    constructor(dynamicListService, transformer, saleEstimateModel) {
        this.dynamicListService = dynamicListService;
        this.transformer = transformer;
        this.saleEstimateModel = saleEstimateModel;
    }
    async getEstimates(filterDTO) {
        const _filterDto = {
            sortOrder: 'desc',
            columnSortBy: 'created_at',
            page: 1,
            pageSize: 12,
            ...filterDTO,
        };
        const filter = this.parseListFilterDTO(_filterDto);
        const dynamicFilter = await this.dynamicListService.dynamicList(SaleEstimate_1.SaleEstimate, filter);
        const { results, pagination } = await this.saleEstimateModel()
            .query()
            .onBuild((builder) => {
            builder.withGraphFetched('customer');
            builder.withGraphFetched('entries');
            builder.withGraphFetched('entries.item');
            dynamicFilter.buildQuery()(builder);
            if (_filterDto?.filterQuery) {
                _filterDto?.filterQuery(builder);
            }
        })
            .pagination(filter.page - 1, filter.pageSize);
        const transformedEstimates = await this.transformer.transform(results, new SaleEstimate_transformer_1.SaleEstimateTransfromer());
        return {
            data: transformedEstimates,
            pagination,
            filterMeta: dynamicFilter.getResponseMeta(),
        };
    }
    parseListFilterDTO(filterDTO) {
        return R.compose(this.dynamicListService.parseStringifiedFilter)(filterDTO);
    }
};
exports.GetSaleEstimatesService = GetSaleEstimatesService;
exports.GetSaleEstimatesService = GetSaleEstimatesService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(SaleEstimate_1.SaleEstimate.name)),
    __metadata("design:paramtypes", [DynamicList_service_1.DynamicListService,
        TransformerInjectable_service_1.TransformerInjectable, Function])
], GetSaleEstimatesService);
//# sourceMappingURL=GetSaleEstimates.service.js.map