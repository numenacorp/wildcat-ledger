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
exports.EditWarehouseTransfer = void 0;
const lodash_1 = require("lodash");
const CommandWarehouseTransfer_1 = require("./CommandWarehouseTransfer");
const common_1 = require("@nestjs/common");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const WarehouseTransfer_1 = require("../models/WarehouseTransfer");
const ItemsEntries_service_1 = require("../../Items/ItemsEntries.service");
let EditWarehouseTransfer = class EditWarehouseTransfer {
    constructor(uow, eventPublisher, commandWarehouseTransfer, itemsEntries, warehouseTransferModel) {
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.commandWarehouseTransfer = commandWarehouseTransfer;
        this.itemsEntries = itemsEntries;
        this.warehouseTransferModel = warehouseTransferModel;
        this.editWarehouseTransfer = async (warehouseTransferId, editWarehouseDTO) => {
            const oldWarehouseTransfer = await this.warehouseTransferModel()
                .query()
                .findById(warehouseTransferId)
                .throwIfNotFound();
            this.commandWarehouseTransfer.validateWarehouseFromToNotSame(editWarehouseDTO);
            const _fromWarehouse = await this.commandWarehouseTransfer.getFromWarehouseOrThrow(editWarehouseDTO.fromWarehouseId);
            const _toWarehouse = await this.commandWarehouseTransfer.getToWarehouseOrThrow(editWarehouseDTO.toWarehouseId);
            const items = await this.itemsEntries.validateItemsIdsExistance(editWarehouseDTO.entries);
            this.commandWarehouseTransfer.validateItemsShouldBeInventory(items);
            return this.uow.withTransaction(async (trx) => {
                await this.eventPublisher.emitAsync(events_1.events.warehouseTransfer.onEdit, {
                    editWarehouseDTO,
                    oldWarehouseTransfer,
                    trx,
                });
                const warehouseTransfer = (await this.warehouseTransferModel()
                    .query(trx)
                    .upsertGraphAndFetch({
                    id: warehouseTransferId,
                    ...(0, lodash_1.omit)(editWarehouseDTO, ['transferDelivered', 'transferInitiated']),
                }));
                await this.eventPublisher.emitAsync(events_1.events.warehouseTransfer.onEdited, {
                    editWarehouseDTO,
                    warehouseTransfer,
                    oldWarehouseTransfer,
                    trx,
                });
                return warehouseTransfer;
            });
        };
    }
};
exports.EditWarehouseTransfer = EditWarehouseTransfer;
exports.EditWarehouseTransfer = EditWarehouseTransfer = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, common_1.Inject)(WarehouseTransfer_1.WarehouseTransfer.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2,
        CommandWarehouseTransfer_1.CommandWarehouseTransfer,
        ItemsEntries_service_1.ItemsEntriesService, Function])
], EditWarehouseTransfer);
//# sourceMappingURL=EditWarehouseTransfer.js.map