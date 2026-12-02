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
Object.defineProperty(exports, "__esModule", { value: true });
exports.DynamicListService = void 0;
const lodash_1 = require("lodash");
const common_1 = require("@nestjs/common");
const DynamicListSortBy_service_1 = require("./DynamicListSortBy.service");
const DynamicListSearch_service_1 = require("./DynamicListSearch.service");
const DynamicListCustomView_service_1 = require("./DynamicListCustomView.service");
const DynamicListFilterRoles_service_1 = require("./DynamicListFilterRoles.service");
const DynamicFilter_1 = require("./DynamicFilter");
let DynamicListService = class DynamicListService {
    constructor(dynamicListFilterRoles, dynamicListSearch, dynamicListSortBy, dynamicListView) {
        this.dynamicListFilterRoles = dynamicListFilterRoles;
        this.dynamicListSearch = dynamicListSearch;
        this.dynamicListSortBy = dynamicListSortBy;
        this.dynamicListView = dynamicListView;
        this.parseFilterObject = (model, filterDTO) => {
            return {
                ...(model.defaultSort
                    ? {
                        sortOrder: model.defaultSort.sortOrder,
                        columnSortBy: model.defaultSort.sortOrder,
                    }
                    : {}),
                ...filterDTO,
            };
        };
        this.dynamicList = async (model, filter) => {
            const dynamicFilter = new DynamicFilter_1.DynamicFilter(model);
            const parsedFilter = this.parseFilterObject(model, filter);
            if (filter.searchKeyword) {
                const dynamicListSearch = this.dynamicListSearch.dynamicSearch(filter.searchKeyword);
                dynamicFilter.setFilter(dynamicListSearch);
            }
            if (filter.viewSlug) {
                const dynamicListCustomView = await this.dynamicListView.dynamicListCustomView(dynamicFilter, filter.viewSlug);
                dynamicFilter.setFilter(dynamicListCustomView);
            }
            if (parsedFilter.columnSortBy) {
                const dynmaicListSortBy = this.dynamicListSortBy.dynamicSortBy(model, parsedFilter.columnSortBy, parsedFilter.sortOrder);
                dynamicFilter.setFilter(dynmaicListSortBy);
            }
            if (!(0, lodash_1.isEmpty)(parsedFilter.filterRoles)) {
                const dynamicFilterRoles = this.dynamicListFilterRoles.dynamicList(model, parsedFilter.filterRoles);
                dynamicFilter.setFilter(dynamicFilterRoles);
            }
            return dynamicFilter;
        };
    }
    parseStringifiedFilter(filterRoles) {
        return {
            ...filterRoles,
            filterRoles: filterRoles.stringifiedFilterRoles
                ? (0, lodash_1.castArray)(JSON.parse(filterRoles.stringifiedFilterRoles))
                : [],
        };
    }
};
exports.DynamicListService = DynamicListService;
exports.DynamicListService = DynamicListService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [DynamicListFilterRoles_service_1.DynamicListFilterRoles,
        DynamicListSearch_service_1.DynamicListSearch,
        DynamicListSortBy_service_1.DynamicListSortBy,
        DynamicListCustomView_service_1.DynamicListCustomView])
], DynamicListService);
//# sourceMappingURL=DynamicList.service.js.map