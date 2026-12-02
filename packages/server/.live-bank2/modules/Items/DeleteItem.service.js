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
exports.DeleteItemService = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../common/events/events");
const Item_1 = require("./models/Item");
const Items_constants_1 = require("./Items.constants");
const UnitOfWork_service_1 = require("../Tenancy/TenancyDB/UnitOfWork.service");
let DeleteItemService = class DeleteItemService {
    constructor(eventEmitter, uow, itemModel) {
        this.eventEmitter = eventEmitter;
        this.uow = uow;
        this.itemModel = itemModel;
    }
    async deleteItem(itemId, trx) {
        const oldItem = await this.itemModel()
            .query()
            .findOne('id', itemId)
            .throwIfNotFound();
        return this.uow.withTransaction(async (trx) => {
            await this.eventEmitter.emitAsync(events_1.events.item.onDeleting, {
                trx,
                oldItem,
            });
            await this.itemModel().query(trx).findById(itemId).deleteIfNoRelations({
                type: Items_constants_1.ERRORS.ITEM_HAS_ASSOCIATED_TRANSACTINS,
            });
            await this.eventEmitter.emitAsync(events_1.events.item.onDeleted, {
                itemId,
                oldItem,
                trx,
            });
        }, trx);
    }
};
exports.DeleteItemService = DeleteItemService;
exports.DeleteItemService = DeleteItemService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(Item_1.Item.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork, Function])
], DeleteItemService);
//# sourceMappingURL=DeleteItem.service.js.map