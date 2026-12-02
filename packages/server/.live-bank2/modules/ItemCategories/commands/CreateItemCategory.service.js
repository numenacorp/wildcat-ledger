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
exports.CreateItemCategoryService = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const CommandItemCategoryValidator_service_1 = require("./CommandItemCategoryValidator.service");
const ItemCategory_model_1 = require("../models/ItemCategory.model");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
let CreateItemCategoryService = class CreateItemCategoryService {
    constructor(uow, validator, eventEmitter, itemCategoryModel) {
        this.uow = uow;
        this.validator = validator;
        this.eventEmitter = eventEmitter;
        this.itemCategoryModel = itemCategoryModel;
    }
    transformOTDToObject(itemCategoryOTD) {
        return {
            ...itemCategoryOTD,
        };
    }
    async newItemCategory(itemCategoryOTD, trx) {
        await this.validator.validateCategoryNameUniquiness(itemCategoryOTD.name);
        if (itemCategoryOTD.sellAccountId) {
            await this.validator.validateSellAccount(itemCategoryOTD.sellAccountId);
        }
        if (itemCategoryOTD.costAccountId) {
            await this.validator.validateCostAccount(itemCategoryOTD.costAccountId);
        }
        if (itemCategoryOTD.inventoryAccountId) {
            await this.validator.validateInventoryAccount(itemCategoryOTD.inventoryAccountId);
        }
        const itemCategoryObj = this.transformOTDToObject(itemCategoryOTD);
        return this.uow.withTransaction(async (trx) => {
            const itemCategory = await this.itemCategoryModel()
                .query(trx)
                .insert({
                ...itemCategoryObj,
            });
            await this.eventEmitter.emitAsync(events_1.events.itemCategory.onCreated, {
                itemCategory,
                trx,
            });
            return itemCategory;
        }, trx);
    }
};
exports.CreateItemCategoryService = CreateItemCategoryService;
exports.CreateItemCategoryService = CreateItemCategoryService = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(ItemCategory_model_1.ItemCategory.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        CommandItemCategoryValidator_service_1.CommandItemCategoryValidatorService,
        event_emitter_1.EventEmitter2, Function])
], CreateItemCategoryService);
//# sourceMappingURL=CreateItemCategory.service.js.map