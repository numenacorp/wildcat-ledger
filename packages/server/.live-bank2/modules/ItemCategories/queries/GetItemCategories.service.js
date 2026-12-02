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
exports.GetItemCategoriesService = void 0;
const R = require("ramda");
const DynamicList_service_1 = require("../../DynamicListing/DynamicList.service");
const ItemCategory_model_1 = require("../models/ItemCategory.model");
const common_1 = require("@nestjs/common");
const DynamicFilter_types_1 = require("../../DynamicListing/DynamicFilter/DynamicFilter.types");
let GetItemCategoriesService = class GetItemCategoriesService {
    constructor(dynamicListService, itemCategoryModel) {
        this.dynamicListService = dynamicListService;
        this.itemCategoryModel = itemCategoryModel;
    }
    parsesListFilterDTO(filterDTO) {
        return R.compose(this.dynamicListService.parseStringifiedFilter)(filterDTO);
    }
    async getItemCategories(filterDto) {
        const _filterDto = {
            sortOrder: DynamicFilter_types_1.ISortOrder.ASC,
            columnSortBy: 'created_at',
            ...filterDto,
        };
        const filter = this.parsesListFilterDTO(_filterDto);
        const dynamicList = await this.dynamicListService.dynamicList(this.itemCategoryModel(), filter);
        const data = await this.itemCategoryModel()
            .query()
            .onBuild((query) => {
            query.select('*', this.itemCategoryModel().relatedQuery('items').count().as('count'));
            dynamicList.buildQuery()(query);
        });
        return data;
    }
};
exports.GetItemCategoriesService = GetItemCategoriesService;
exports.GetItemCategoriesService = GetItemCategoriesService = __decorate([
    __param(1, (0, common_1.Inject)(ItemCategory_model_1.ItemCategory.name)),
    __metadata("design:paramtypes", [DynamicList_service_1.DynamicListService, Function])
], GetItemCategoriesService);
//# sourceMappingURL=GetItemCategories.service.js.map