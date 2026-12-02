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
exports.BulkDeleteItemCategoriesService = void 0;
const common_1 = require("@nestjs/common");
const promise_pool_1 = require("@supercharge/promise-pool");
const lodash_1 = require("lodash");
const DeleteItemCategory_service_1 = require("./commands/DeleteItemCategory.service");
let BulkDeleteItemCategoriesService = class BulkDeleteItemCategoriesService {
    constructor(deleteItemCategoryService) {
        this.deleteItemCategoryService = deleteItemCategoryService;
    }
    async bulkDeleteItemCategories(itemCategoryIds, options, trx) {
        const { skipUndeletable = false } = options ?? {};
        const categoriesIds = (0, lodash_1.uniq)((0, lodash_1.castArray)(itemCategoryIds));
        const results = await promise_pool_1.PromisePool.withConcurrency(1)
            .for(categoriesIds)
            .process(async (itemCategoryId) => {
            try {
                await this.deleteItemCategoryService.deleteItemCategory(itemCategoryId, trx);
            }
            catch (error) {
                if (!skipUndeletable) {
                    throw error;
                }
            }
        });
        if (!skipUndeletable && results.errors && results.errors.length > 0) {
            throw results.errors[0].raw ?? results.errors[0];
        }
    }
};
exports.BulkDeleteItemCategoriesService = BulkDeleteItemCategoriesService;
exports.BulkDeleteItemCategoriesService = BulkDeleteItemCategoriesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [DeleteItemCategory_service_1.DeleteItemCategoryService])
], BulkDeleteItemCategoriesService);
//# sourceMappingURL=BulkDeleteItemCategories.service.js.map