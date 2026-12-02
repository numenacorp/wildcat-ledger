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
exports.ExpenseDTOTransformer = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const moment = require("moment");
const R = require("ramda");
const composeAsync = require("async/compose");
const BranchTransactionDTOTransform_1 = require("../../Branches/integrations/BranchTransactionDTOTransform");
const associate_item_entries_index_1 = require("../../../utils/associate-item-entries-index");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
let ExpenseDTOTransformer = class ExpenseDTOTransformer {
    constructor(branchDTOTransform, tenancyContext) {
        this.branchDTOTransform = branchDTOTransform;
        this.tenancyContext = tenancyContext;
        this.getExpenseLandedCostAmount = (expenseDTO) => {
            const landedCostEntries = expenseDTO.categories.filter((entry) => {
                return entry.landedCost === true;
            });
            return this.getExpenseCategoriesTotal(landedCostEntries);
        };
        this.getExpenseCategoriesTotal = (categories) => {
            return (0, lodash_1.sumBy)(categories, 'amount');
        };
        this.expenseCreateDTO = async (expenseDTO) => {
            const initialDTO = await this.expenseDTOToModel(expenseDTO);
            const tenant = await this.tenancyContext.getTenant(true);
            return {
                ...initialDTO,
                currencyCode: expenseDTO.currencyCode || tenant?.metadata?.baseCurrency,
                exchangeRate: expenseDTO.exchangeRate || 1,
            };
        };
        this.expenseEditDTO = async (expenseDTO) => {
            return this.expenseDTOToModel(expenseDTO);
        };
    }
    async expenseDTOToModel(expenseDTO) {
        const landedCostAmount = this.getExpenseLandedCostAmount(expenseDTO);
        const totalAmount = this.getExpenseCategoriesTotal(expenseDTO.categories);
        const categories = R.compose(associate_item_entries_index_1.assocItemEntriesDefaultIndex)(expenseDTO.categories || []);
        const initialDTO = {
            ...(0, lodash_1.omit)(expenseDTO, ['publish', 'attachments']),
            categories,
            totalAmount,
            landedCostAmount,
            paymentDate: moment(expenseDTO.paymentDate).toMySqlDateTime(),
            ...(expenseDTO.publish
                ? {
                    publishedAt: moment().toMySqlDateTime(),
                }
                : {}),
        };
        const asyncDto = await composeAsync((this.branchDTOTransform.transformDTO))(initialDTO);
        return asyncDto;
    }
};
exports.ExpenseDTOTransformer = ExpenseDTOTransformer;
exports.ExpenseDTOTransformer = ExpenseDTOTransformer = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [BranchTransactionDTOTransform_1.BranchTransactionDTOTransformer,
        TenancyContext_service_1.TenancyContext])
], ExpenseDTOTransformer);
//# sourceMappingURL=CommandExpenseDTO.transformer.js.map