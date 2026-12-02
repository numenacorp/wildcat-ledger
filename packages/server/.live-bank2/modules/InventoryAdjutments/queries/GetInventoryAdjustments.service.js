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
exports.GetInventoryAdjustmentsService = void 0;
const common_1 = require("@nestjs/common");
const R = require("ramda");
const InventoryAdjustmentTransformer_1 = require("../InventoryAdjustmentTransformer");
const InventoryAdjustment_1 = require("../models/InventoryAdjustment");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const DynamicList_service_1 = require("../../DynamicListing/DynamicList.service");
const DynamicFilter_types_1 = require("../../DynamicListing/DynamicFilter/DynamicFilter.types");
let GetInventoryAdjustmentsService = class GetInventoryAdjustmentsService {
    constructor(transformer, dynamicListService, inventoryAdjustmentModel) {
        this.transformer = transformer;
        this.dynamicListService = dynamicListService;
        this.inventoryAdjustmentModel = inventoryAdjustmentModel;
    }
    async getInventoryAdjustments(filterDTO) {
        const parsedFilterDto = {
            sortOrder: DynamicFilter_types_1.ISortOrder.DESC,
            columnSortBy: 'created_at',
            page: 1,
            pageSize: 12,
            ...filterDTO,
        };
        const filter = this.parseListFilterDTO(parsedFilterDto);
        const dynamicFilter = await this.dynamicListService.dynamicList(this.inventoryAdjustmentModel(), filter);
        const { results, pagination } = await this.inventoryAdjustmentModel()
            .query()
            .onBuild((query) => {
            query.withGraphFetched('entries.item');
            query.withGraphFetched('adjustmentAccount');
            dynamicFilter.buildQuery()(query);
        })
            .pagination(filter.page - 1, filter.pageSize);
        const data = await this.transformer.transform(results, new InventoryAdjustmentTransformer_1.InventoryAdjustmentTransformer());
        return { data, pagination };
    }
    parseListFilterDTO(filterDTO) {
        return R.compose(this.dynamicListService.parseStringifiedFilter)(filterDTO);
    }
};
exports.GetInventoryAdjustmentsService = GetInventoryAdjustmentsService;
exports.GetInventoryAdjustmentsService = GetInventoryAdjustmentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(InventoryAdjustment_1.InventoryAdjustment.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable,
        DynamicList_service_1.DynamicListService, Function])
], GetInventoryAdjustmentsService);
//# sourceMappingURL=GetInventoryAdjustments.service.js.map