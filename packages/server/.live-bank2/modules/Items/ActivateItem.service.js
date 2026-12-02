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
exports.ActivateItemService = void 0;
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const Item_1 = require("./models/Item");
const UnitOfWork_service_1 = require("../Tenancy/TenancyDB/UnitOfWork.service");
const events_1 = require("../../common/events/events");
let ActivateItemService = class ActivateItemService {
    constructor(itemModel, eventEmitter, uow) {
        this.itemModel = itemModel;
        this.eventEmitter = eventEmitter;
        this.uow = uow;
    }
    async activateItem(itemId, trx) {
        const oldItem = await this.itemModel()
            .query()
            .findById(itemId)
            .throwIfNotFound();
        return this.uow.withTransaction(async (trx) => {
            await this.itemModel()
                .query(trx)
                .findById(itemId)
                .patch({ active: true });
            await this.eventEmitter.emitAsync(events_1.events.item.onActivated, {
                itemId,
                item: oldItem,
                trx,
            });
        }, trx);
    }
};
exports.ActivateItemService = ActivateItemService;
exports.ActivateItemService = ActivateItemService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Item_1.Item.name)),
    __metadata("design:paramtypes", [Function, event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork])
], ActivateItemService);
//# sourceMappingURL=ActivateItem.service.js.map