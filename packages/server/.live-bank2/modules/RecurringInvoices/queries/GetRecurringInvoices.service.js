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
exports.GetRecurringInvoices = void 0;
const common_1 = require("@nestjs/common");
const R = require("ramda");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const DynamicList_service_1 = require("../../DynamicListing/DynamicList.service");
const RecurringInvoice_1 = require("../models/RecurringInvoice");
const RecurringInvoice_transformer_1 = require("./RecurringInvoice.transformer");
let GetRecurringInvoices = class GetRecurringInvoices {
    constructor(dynamicListService, transformer, recurringInvoiceModel) {
        this.dynamicListService = dynamicListService;
        this.transformer = transformer;
        this.recurringInvoiceModel = recurringInvoiceModel;
    }
    async getRecurringInvoices(filterDTO) {
        const _filterDto = {
            sortOrder: 'ASC',
            columnSortBy: 'next_invoice_date',
            page: 1,
            pageSize: 12,
            ...filterDTO,
        };
        const filter = this.parseListFilterDTO(_filterDto);
        const dynamicFilter = await this.dynamicListService.dynamicList(this.recurringInvoiceModel(), filter);
        const { results, pagination } = await this.recurringInvoiceModel()
            .query()
            .onBuild((builder) => {
            builder.withGraphFetched('entries.item');
            builder.withGraphFetched('customer');
            dynamicFilter.buildQuery()(builder);
            _filterDto?.filterQuery?.(builder);
        })
            .pagination(filter.page - 1, filter.pageSize);
        const data = await this.transformer.transform(results, new RecurringInvoice_transformer_1.RecurringInvoiceTransformer());
        return {
            data,
            pagination,
            filterMeta: dynamicFilter.getResponseMeta(),
        };
    }
    parseListFilterDTO(filterDTO) {
        return R.compose(this.dynamicListService.parseStringifiedFilter)(filterDTO);
    }
};
exports.GetRecurringInvoices = GetRecurringInvoices;
exports.GetRecurringInvoices = GetRecurringInvoices = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(RecurringInvoice_1.RecurringInvoice.name)),
    __metadata("design:paramtypes", [DynamicList_service_1.DynamicListService,
        TransformerInjectable_service_1.TransformerInjectable, Function])
], GetRecurringInvoices);
//# sourceMappingURL=GetRecurringInvoices.service.js.map