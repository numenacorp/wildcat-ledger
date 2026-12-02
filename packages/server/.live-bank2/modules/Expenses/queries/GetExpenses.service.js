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
exports.GetExpensesService = void 0;
const R = require("ramda");
const Expense_transformer_1 = require("./Expense.transformer");
const DynamicList_service_1 = require("../../DynamicListing/DynamicList.service");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const common_1 = require("@nestjs/common");
const Expense_model_1 = require("../models/Expense.model");
let GetExpensesService = class GetExpensesService {
    constructor(transformer, dynamicListService, expense) {
        this.transformer = transformer;
        this.dynamicListService = dynamicListService;
        this.expense = expense;
    }
    async getExpensesList(filterDTO) {
        const _filterDto = {
            sortOrder: 'desc',
            columnSortBy: 'created_at',
            page: 1,
            pageSize: 12,
            ...filterDTO,
        };
        const filter = this.parseListFilterDTO(_filterDto);
        const dynamicList = await this.dynamicListService.dynamicList(this.expense(), filter);
        const { results, pagination } = await this.expense()
            .query()
            .onBuild((builder) => {
            builder.withGraphFetched('paymentAccount');
            builder.withGraphFetched('categories.expenseAccount');
            dynamicList.buildQuery()(builder);
            if (_filterDto?.filterQuery) {
                _filterDto?.filterQuery(builder);
            }
        })
            .pagination(filter.page - 1, filter.pageSize);
        const data = await this.transformer.transform(results, new Expense_transformer_1.ExpenseTransfromer());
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
exports.GetExpensesService = GetExpensesService;
exports.GetExpensesService = GetExpensesService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(Expense_model_1.Expense.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable,
        DynamicList_service_1.DynamicListService, Function])
], GetExpensesService);
//# sourceMappingURL=GetExpenses.service.js.map