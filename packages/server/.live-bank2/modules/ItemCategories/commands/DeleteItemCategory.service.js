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
exports.DeleteItemCategoryService = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const CommandItemCategoryValidator_service_1 = require("./CommandItemCategoryValidator.service");
const ItemCategory_model_1 = require("../models/ItemCategory.model");
const events_1 = require("../../../common/events/events");
const Item_1 = require("../../Items/models/Item");
let DeleteItemCategoryService = class DeleteItemCategoryService {
    constructor(uow, validator, eventEmitter, itemCategoryModel, itemModel) {
        this.uow = uow;
        this.validator = validator;
        this.eventEmitter = eventEmitter;
        this.itemCategoryModel = itemCategoryModel;
        this.itemModel = itemModel;
    }
    async deleteItemCategory(itemCategoryId, trx) {
        const oldItemCategory = await this.itemCategoryModel()
            .query()
            .findById(itemCategoryId)
            .throwIfNotFound();
        return this.uow.withTransaction(async (trx) => {
            await this.unassociateItemsWithCategories(itemCategoryId, trx);
            await this.itemCategoryModel()
                .query(trx)
                .findById(itemCategoryId)
                .delete();
            await this.eventEmitter.emitAsync(events_1.events.itemCategory.onDeleted, {
                itemCategoryId,
                oldItemCategory,
            });
        }, trx);
    }
    async unassociateItemsWithCategories(itemCategoryId, trx) {
        const ids = Array.isArray(itemCategoryId)
            ? itemCategoryId
            : [itemCategoryId];
        await this.itemModel()
            .query(trx)
            .whereIn('category_id', ids)
            .patch({ categoryId: null });
    }
};
exports.DeleteItemCategoryService = DeleteItemCategoryService;
exports.DeleteItemCategoryService = DeleteItemCategoryService = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(ItemCategory_model_1.ItemCategory.name)),
    __param(4, (0, common_1.Inject)(Item_1.Item.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        CommandItemCategoryValidator_service_1.CommandItemCategoryValidatorService,
        event_emitter_1.EventEmitter2, Function, Function])
], DeleteItemCategoryService);
//# sourceMappingURL=DeleteItemCategory.service.js.map