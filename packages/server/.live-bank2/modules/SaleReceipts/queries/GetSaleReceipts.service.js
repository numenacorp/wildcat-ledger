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
exports.GetSaleReceiptsService = void 0;
const R = require("ramda");
const common_1 = require("@nestjs/common");
const SaleReceiptTransformer_1 = require("./SaleReceiptTransformer");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const DynamicList_service_1 = require("../../DynamicListing/DynamicList.service");
const SaleReceipt_1 = require("../models/SaleReceipt");
let GetSaleReceiptsService = class GetSaleReceiptsService {
    constructor(transformer, dynamicListService, saleReceiptModel) {
        this.transformer = transformer;
        this.dynamicListService = dynamicListService;
        this.saleReceiptModel = saleReceiptModel;
    }
    async getSaleReceipts(filterDTO) {
        const _filterDto = {
            sortOrder: 'desc',
            columnSortBy: 'created_at',
            page: 1,
            pageSize: 12,
            ...filterDTO,
        };
        const filter = this.parseListFilterDTO(_filterDto);
        const dynamicFilter = await this.dynamicListService.dynamicList(SaleReceipt_1.SaleReceipt, filter);
        const { results, pagination } = await this.saleReceiptModel()
            .query()
            .onBuild((builder) => {
            builder.withGraphFetched('depositAccount');
            builder.withGraphFetched('customer');
            builder.withGraphFetched('entries.item');
            dynamicFilter.buildQuery()(builder);
            if (_filterDto?.filterQuery) {
                _filterDto?.filterQuery(builder);
            }
        })
            .pagination(filter.page - 1, filter.pageSize);
        const salesEstimates = await this.transformer.transform(results, new SaleReceiptTransformer_1.SaleReceiptTransformer());
        return {
            data: salesEstimates,
            pagination,
            filterMeta: dynamicFilter.getResponseMeta(),
        };
    }
    parseListFilterDTO(filterDTO) {
        return R.compose(this.dynamicListService.parseStringifiedFilter)(filterDTO);
    }
};
exports.GetSaleReceiptsService = GetSaleReceiptsService;
exports.GetSaleReceiptsService = GetSaleReceiptsService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(SaleReceipt_1.SaleReceipt.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable,
        DynamicList_service_1.DynamicListService, Function])
], GetSaleReceiptsService);
//# sourceMappingURL=GetSaleReceipts.service.js.map