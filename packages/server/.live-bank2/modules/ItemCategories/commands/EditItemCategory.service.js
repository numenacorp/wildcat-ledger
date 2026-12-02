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
exports.EditItemCategoryService = void 0;
const common_1 = require("@nestjs/common");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const CommandItemCategoryValidator_service_1 = require("./CommandItemCategoryValidator.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const ItemCategory_model_1 = require("../models/ItemCategory.model");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
let EditItemCategoryService = class EditItemCategoryService {
    constructor(uow, validator, eventEmitter, tenancyContext, itemCategoryModel) {
        this.uow = uow;
        this.validator = validator;
        this.eventEmitter = eventEmitter;
        this.tenancyContext = tenancyContext;
        this.itemCategoryModel = itemCategoryModel;
    }
    async editItemCategory(itemCategoryId, itemCategoryOTD) {
        const oldItemCategory = await this.itemCategoryModel()
            .query()
            .findById(itemCategoryId)
            .throwIfNotFound();
        await this.validator.validateCategoryNameUniquiness(itemCategoryOTD.name, itemCategoryId);
        if (itemCategoryOTD.sellAccountId) {
            await this.validator.validateSellAccount(itemCategoryOTD.sellAccountId);
        }
        if (itemCategoryOTD.costAccountId) {
            await this.validator.validateCostAccount(itemCategoryOTD.costAccountId);
        }
        if (itemCategoryOTD.inventoryAccountId) {
            await this.validator.validateInventoryAccount(itemCategoryOTD.inventoryAccountId);
        }
        const authorizedUser = await this.tenancyContext.getSystemUser();
        const itemCategoryObj = this.transformOTDToObject(itemCategoryOTD, authorizedUser);
        return this.uow.withTransaction(async (trx) => {
            const itemCategory = await this.itemCategoryModel()
                .query(trx)
                .patchAndFetchById(itemCategoryId, { ...itemCategoryObj });
            await this.eventEmitter.emitAsync(events_1.events.itemCategory.onEdited, {
                oldItemCategory,
                trx,
            });
            return itemCategory;
        });
    }
    transformOTDToObject(itemCategoryOTD, authorizedUser) {
        return { ...itemCategoryOTD, userId: authorizedUser.id };
    }
};
exports.EditItemCategoryService = EditItemCategoryService;
exports.EditItemCategoryService = EditItemCategoryService = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, common_1.Inject)(ItemCategory_model_1.ItemCategory.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        CommandItemCategoryValidator_service_1.CommandItemCategoryValidatorService,
        event_emitter_1.EventEmitter2,
        TenancyContext_service_1.TenancyContext, Function])
], EditItemCategoryService);
//# sourceMappingURL=EditItemCategory.service.js.map