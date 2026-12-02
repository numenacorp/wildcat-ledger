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
exports.DeleteWarehouseTransfer = void 0;
const common_1 = require("@nestjs/common");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const WarehouseTransfer_1 = require("../models/WarehouseTransfer");
const WarehouseTransferEntry_1 = require("../models/WarehouseTransferEntry");
let DeleteWarehouseTransfer = class DeleteWarehouseTransfer {
    constructor(uow, eventPublisher, warehouseTransferModel, warehouseTransferEntryModel) {
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.warehouseTransferModel = warehouseTransferModel;
        this.warehouseTransferEntryModel = warehouseTransferEntryModel;
        this.deleteWarehouseTransfer = async (warehouseTransferId, trx) => {
            const oldWarehouseTransfer = await this.warehouseTransferModel()
                .query()
                .findById(warehouseTransferId)
                .throwIfNotFound();
            return this.uow.withTransaction(async (trx) => {
                await this.eventPublisher.emitAsync(events_1.events.warehouseTransfer.onDelete, {
                    oldWarehouseTransfer,
                    trx,
                });
                await this.warehouseTransferEntryModel()
                    .query(trx)
                    .where('warehouseTransferId', warehouseTransferId)
                    .delete();
                await this.warehouseTransferModel()
                    .query(trx)
                    .findById(warehouseTransferId)
                    .delete();
                await this.eventPublisher.emitAsync(events_1.events.warehouseTransfer.onDeleted, {
                    oldWarehouseTransfer,
                    trx,
                });
            }, trx);
        };
    }
};
exports.DeleteWarehouseTransfer = DeleteWarehouseTransfer;
exports.DeleteWarehouseTransfer = DeleteWarehouseTransfer = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(WarehouseTransfer_1.WarehouseTransfer.name)),
    __param(3, (0, common_1.Inject)(WarehouseTransferEntry_1.WarehouseTransferEntry.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2, Function, Function])
], DeleteWarehouseTransfer);
//# sourceMappingURL=DeleteWarehouseTransfer.js.map