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
exports.GetPaymentsReceivedService = void 0;
const R = require("ramda");
const PaymentReceivedTransformer_1 = require("./PaymentReceivedTransformer");
const common_1 = require("@nestjs/common");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const DynamicList_service_1 = require("../../DynamicListing/DynamicList.service");
const PaymentReceived_1 = require("../models/PaymentReceived");
let GetPaymentsReceivedService = class GetPaymentsReceivedService {
    constructor(dynamicListService, transformer, paymentReceivedModel) {
        this.dynamicListService = dynamicListService;
        this.transformer = transformer;
        this.paymentReceivedModel = paymentReceivedModel;
    }
    async getPaymentReceives(filterDTO) {
        const _filterDto = {
            sortOrder: 'desc',
            columnSortBy: 'created_at',
            page: 1,
            pageSize: 12,
            ...filterDTO,
        };
        const filter = this.parseListFilterDTO(_filterDto);
        const dynamicList = await this.dynamicListService.dynamicList(PaymentReceived_1.PaymentReceived, filter);
        const { results, pagination } = await this.paymentReceivedModel()
            .query()
            .onBuild((builder) => {
            builder.withGraphFetched('customer');
            builder.withGraphFetched('depositAccount');
            dynamicList.buildQuery()(builder);
            if (_filterDto?.filterQuery) {
                _filterDto.filterQuery(builder);
            }
        })
            .pagination(filter.page - 1, filter.pageSize);
        const data = await this.transformer.transform(results, new PaymentReceivedTransformer_1.PaymentReceiveTransfromer());
        return {
            data,
            pagination,
            filterMeta: dynamicList.getResponseMeta(),
        };
    }
    parseListFilterDTO(filterDTO) {
        return R.compose(this.dynamicListService.parseStringifiedFilter)(filterDTO);
    }
};
exports.GetPaymentsReceivedService = GetPaymentsReceivedService;
exports.GetPaymentsReceivedService = GetPaymentsReceivedService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(PaymentReceived_1.PaymentReceived.name)),
    __metadata("design:paramtypes", [DynamicList_service_1.DynamicListService,
        TransformerInjectable_service_1.TransformerInjectable, Function])
], GetPaymentsReceivedService);
//# sourceMappingURL=GetPaymentsReceived.service.js.map