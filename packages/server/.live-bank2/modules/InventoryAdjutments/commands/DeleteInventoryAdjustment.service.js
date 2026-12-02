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
exports.DeleteInventoryAdjustmentService = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const InventoryAdjustmentEntry_1 = require("../models/InventoryAdjustmentEntry");
const InventoryAdjustment_1 = require("../models/InventoryAdjustment");
let DeleteInventoryAdjustmentService = class DeleteInventoryAdjustmentService {
    constructor(eventEmitter, uow, inventoryAdjustmentModel, inventoryAdjustmentEntryModel) {
        this.eventEmitter = eventEmitter;
        this.uow = uow;
        this.inventoryAdjustmentModel = inventoryAdjustmentModel;
        this.inventoryAdjustmentEntryModel = inventoryAdjustmentEntryModel;
    }
    async deleteInventoryAdjustment(inventoryAdjustmentId) {
        const oldInventoryAdjustment = await this.inventoryAdjustmentModel()
            .query()
            .findById(inventoryAdjustmentId)
            .throwIfNotFound();
        return this.uow.withTransaction(async (trx) => {
            await this.eventEmitter.emitAsync(events_1.events.inventoryAdjustment.onDeleting, {
                inventoryAdjustment: oldInventoryAdjustment,
                trx,
            });
            await this.inventoryAdjustmentEntryModel()
                .query(trx)
                .where('adjustment_id', inventoryAdjustmentId)
                .delete();
            await this.inventoryAdjustmentModel()
                .query(trx)
                .findById(inventoryAdjustmentId)
                .delete();
            await this.eventEmitter.emitAsync(events_1.events.inventoryAdjustment.onDeleted, {
                inventoryAdjustmentId,
                oldInventoryAdjustment,
                trx,
            });
        });
    }
};
exports.DeleteInventoryAdjustmentService = DeleteInventoryAdjustmentService;
exports.DeleteInventoryAdjustmentService = DeleteInventoryAdjustmentService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(InventoryAdjustment_1.InventoryAdjustment.name)),
    __param(3, (0, common_1.Inject)(InventoryAdjustmentEntry_1.InventoryAdjustmentEntry.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork, Function, Function])
], DeleteInventoryAdjustmentService);
//# sourceMappingURL=DeleteInventoryAdjustment.service.js.map