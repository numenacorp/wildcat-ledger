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
exports.GetWarehouseTransfers = void 0;
const R = require("ramda");
const common_1 = require("@nestjs/common");
const WarehouseTransferTransfomer_1 = require("./WarehouseTransferTransfomer");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const DynamicList_service_1 = require("../../DynamicListing/DynamicList.service");
const WarehouseTransfer_1 = require("../models/WarehouseTransfer");
let GetWarehouseTransfers = class GetWarehouseTransfers {
    constructor(dynamicListService, transformer, warehouseTransferModel) {
        this.dynamicListService = dynamicListService;
        this.transformer = transformer;
        this.warehouseTransferModel = warehouseTransferModel;
        this.getWarehouseTransfers = async (filterDTO) => {
            const filter = this.parseListFilterDTO({
                sortOrder: 'desc',
                columnSortBy: 'created_at',
                page: 1,
                pageSize: 12,
                ...filterDTO,
            });
            const dynamicFilter = await this.dynamicListService.dynamicList(this.warehouseTransferModel(), filter);
            const { results, pagination } = await this.warehouseTransferModel()
                .query()
                .onBuild((query) => {
                query.withGraphFetched('entries.item');
                query.withGraphFetched('fromWarehouse');
                query.withGraphFetched('toWarehouse');
                dynamicFilter.buildQuery()(query);
            })
                .pagination(filter.page - 1, filter.pageSize);
            const data = await this.transformer.transform(results, new WarehouseTransferTransfomer_1.WarehouseTransferTransformer());
            return {
                data,
                pagination,
                filter,
            };
        };
    }
    parseListFilterDTO(filterDTO) {
        return R.compose(this.dynamicListService.parseStringifiedFilter)(filterDTO);
    }
};
exports.GetWarehouseTransfers = GetWarehouseTransfers;
exports.GetWarehouseTransfers = GetWarehouseTransfers = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(WarehouseTransfer_1.WarehouseTransfer.name)),
    __metadata("design:paramtypes", [DynamicList_service_1.DynamicListService,
        TransformerInjectable_service_1.TransformerInjectable, Function])
], GetWarehouseTransfers);
//# sourceMappingURL=GetWarehouseTransfers.js.map