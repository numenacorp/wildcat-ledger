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
exports.GetCustomers = void 0;
const DynamicList_service_1 = require("../../DynamicListing/DynamicList.service");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const common_1 = require("@nestjs/common");
const R = require("ramda");
const Customer_1 = require("../models/Customer");
const CustomerTransformer_1 = require("./CustomerTransformer");
let GetCustomers = class GetCustomers {
    constructor(dynamicListService, transformer, customerModel) {
        this.dynamicListService = dynamicListService;
        this.transformer = transformer;
        this.customerModel = customerModel;
    }
    parseCustomersListFilterDTO(filterDTO) {
        return R.compose(this.dynamicListService.parseStringifiedFilter)(filterDTO);
    }
    async getCustomersList(filterDto) {
        const _filterDto = {
            inactiveMode: false,
            sortOrder: 'desc',
            columnSortBy: 'created_at',
            page: 1,
            pageSize: 12,
            ...filterDto,
        };
        const filter = this.parseCustomersListFilterDTO(_filterDto);
        const dynamicList = await this.dynamicListService.dynamicList(this.customerModel(), filter);
        const { results, pagination } = await this.customerModel()
            .query()
            .onBuild((builder) => {
            dynamicList.buildQuery()(builder);
            builder.modify('inactiveMode', filter.inactiveMode);
        })
            .pagination(filter.page - 1, filter.pageSize);
        const data = await this.transformer.transform(results, new CustomerTransformer_1.CustomerTransfromer());
        return {
            data,
            pagination,
            filterMeta: dynamicList.getResponseMeta(),
        };
    }
};
exports.GetCustomers = GetCustomers;
exports.GetCustomers = GetCustomers = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(Customer_1.Customer.name)),
    __metadata("design:paramtypes", [DynamicList_service_1.DynamicListService,
        TransformerInjectable_service_1.TransformerInjectable, Function])
], GetCustomers);
//# sourceMappingURL=GetCustomers.service.js.map