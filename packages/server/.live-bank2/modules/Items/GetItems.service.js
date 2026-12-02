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
exports.GetItemsService = void 0;
const R = require("ramda");
const common_1 = require("@nestjs/common");
const TransformerInjectable_service_1 = require("../Transformer/TransformerInjectable.service");
const DynamicList_service_1 = require("../DynamicListing/DynamicList.service");
const Item_1 = require("./models/Item");
const Item_transformer_1 = require("./Item.transformer");
const DynamicFilter_types_1 = require("../DynamicListing/DynamicFilter/DynamicFilter.types");
let GetItemsService = class GetItemsService {
    constructor(dynamicListService, transformer, itemModel) {
        this.dynamicListService = dynamicListService;
        this.transformer = transformer;
        this.itemModel = itemModel;
    }
    parseItemsListFilterDTO(filterDTO) {
        return R.compose((this.dynamicListService.parseStringifiedFilter))(filterDTO);
    }
    async getItems(filterDto) {
        const _filterDto = {
            sortOrder: DynamicFilter_types_1.ISortOrder.DESC,
            columnSortBy: 'created_at',
            page: 1,
            pageSize: 12,
            inactiveMode: false,
            ...filterDto,
        };
        const filter = this.parseItemsListFilterDTO(_filterDto);
        const dynamicFilter = await this.dynamicListService.dynamicList(Item_1.Item, filter);
        const { results: items, pagination } = await this.itemModel()
            .query()
            .onBuild((builder) => {
            builder.modify('inactiveMode', filter.inactiveMode);
            builder.withGraphFetched('inventoryAccount');
            builder.withGraphFetched('sellAccount');
            builder.withGraphFetched('costAccount');
            builder.withGraphFetched('category');
            dynamicFilter.buildQuery()(builder);
        })
            .pagination(filter.page - 1, filter.pageSize);
        const data = await this.transformer.transform(items, new Item_transformer_1.ItemTransformer());
        return {
            data,
            pagination,
            filterMeta: dynamicFilter.getResponseMeta(),
        };
    }
};
exports.GetItemsService = GetItemsService;
exports.GetItemsService = GetItemsService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(Item_1.Item.name)),
    __metadata("design:paramtypes", [DynamicList_service_1.DynamicListService,
        TransformerInjectable_service_1.TransformerInjectable, Function])
], GetItemsService);
//# sourceMappingURL=GetItems.service.js.map