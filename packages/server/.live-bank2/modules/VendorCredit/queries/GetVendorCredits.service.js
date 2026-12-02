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
exports.GetVendorCreditsService = void 0;
const R = require("ramda");
const common_1 = require("@nestjs/common");
const VendorCreditTransformer_1 = require("./VendorCreditTransformer");
const DynamicList_service_1 = require("../../DynamicListing/DynamicList.service");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const VendorCredit_1 = require("../models/VendorCredit");
let GetVendorCreditsService = class GetVendorCreditsService {
    constructor(dynamicListService, transformer, vendorCreditModel) {
        this.dynamicListService = dynamicListService;
        this.transformer = transformer;
        this.vendorCreditModel = vendorCreditModel;
        this.parseListFilterDTO = (filterDTO) => {
            return R.compose(this.dynamicListService.parseStringifiedFilter)(filterDTO);
        };
        this.getVendorCredits = async (vendorCreditQuery) => {
            const filterDto = {
                sortOrder: 'desc',
                columnSortBy: 'created_at',
                page: 1,
                pageSize: 12,
                ...vendorCreditQuery,
            };
            const filter = this.parseListFilterDTO(filterDto);
            const dynamicFilter = await this.dynamicListService.dynamicList(VendorCredit_1.VendorCredit, filter);
            const { results, pagination } = await this.vendorCreditModel()
                .query()
                .onBuild((builder) => {
                builder.withGraphFetched('entries');
                builder.withGraphFetched('vendor');
                dynamicFilter.buildQuery()(builder);
                if (filterDto?.filterQuery) {
                    filterDto?.filterQuery(builder);
                }
            })
                .pagination(filterDto.page - 1, filterDto.pageSize);
            const data = await this.transformer.transform(results, new VendorCreditTransformer_1.VendorCreditTransformer());
            return {
                data,
                pagination,
                filterMeta: dynamicFilter.getResponseMeta(),
            };
        };
    }
};
exports.GetVendorCreditsService = GetVendorCreditsService;
exports.GetVendorCreditsService = GetVendorCreditsService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(VendorCredit_1.VendorCredit.name)),
    __metadata("design:paramtypes", [DynamicList_service_1.DynamicListService,
        TransformerInjectable_service_1.TransformerInjectable, Function])
], GetVendorCreditsService);
//# sourceMappingURL=GetVendorCredits.service.js.map