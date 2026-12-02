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
exports.CreateWarehouseTransfer = void 0;
const lodash_1 = require("lodash");
const R = require("ramda");
const CommandWarehouseTransfer_1 = require("./CommandWarehouseTransfer");
const WarehouseTransferAutoIncrement_1 = require("./WarehouseTransferAutoIncrement");
const WarehouseTransfer_1 = require("../models/WarehouseTransfer");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const ItemsEntries_service_1 = require("../../Items/ItemsEntries.service");
const InventoryCosts_service_1 = require("../../InventoryCost/commands/InventoryCosts.service");
const common_1 = require("@nestjs/common");
const events_1 = require("../../../common/events/events");
let CreateWarehouseTransfer = class CreateWarehouseTransfer {
    constructor(uow, eventPublisher, itemsEntries, inventoryItemCost, autoIncrementOrders, commandWarehouseTransfer, warehouseTransferModel) {
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.itemsEntries = itemsEntries;
        this.inventoryItemCost = inventoryItemCost;
        this.autoIncrementOrders = autoIncrementOrders;
        this.commandWarehouseTransfer = commandWarehouseTransfer;
        this.warehouseTransferModel = warehouseTransferModel;
        this.transformDTOToModel = async (warehouseTransferDTO) => {
            const entries = await this.transformEntries(warehouseTransferDTO, warehouseTransferDTO.entries);
            const autoNextNumber = await this.autoIncrementOrders.getNextTransferNumber();
            const transactionNumber = warehouseTransferDTO.transactionNumber || autoNextNumber;
            return {
                ...(0, lodash_1.omit)(warehouseTransferDTO, ['transferDelivered', 'transferInitiated']),
                transactionNumber,
                ...(warehouseTransferDTO.transferDelivered
                    ? {
                        transferDeliveredAt: new Date(),
                    }
                    : {}),
                ...(warehouseTransferDTO.transferDelivered ||
                    warehouseTransferDTO.transferInitiated
                    ? {
                        transferInitiatedAt: new Date(),
                    }
                    : {}),
                entries,
            };
        };
        this.transformEntryAssocAverageCost = R.curry((inventoryItemsCostMap, entry) => {
            const itemValuation = inventoryItemsCostMap.get(entry.itemId);
            const itemCost = (0, lodash_1.get)(itemValuation, 'average', 0);
            return (0, lodash_1.isNumber)(entry.cost) ? entry : R.assoc('cost', itemCost, entry);
        });
        this.transformEntries = async (warehouseTransferDTO, entries) => {
            const inventoryItemsIds = warehouseTransferDTO.entries.map((e) => e.itemId);
            const inventoryItemsCostMap = await this.inventoryItemCost.getItemsInventoryValuation(inventoryItemsIds, warehouseTransferDTO.date);
            const assocAverageCost = this.transformEntryAssocAverageCost(inventoryItemsCostMap);
            return entries.map((entry) => assocAverageCost(entry));
        };
        this.authorize = async (warehouseTransferDTO) => {
            this.commandWarehouseTransfer.validateWarehouseFromToNotSame(warehouseTransferDTO);
            const _fromWarehouse = await this.commandWarehouseTransfer.getFromWarehouseOrThrow(warehouseTransferDTO.fromWarehouseId);
            const _toWarehouse = await this.commandWarehouseTransfer.getToWarehouseOrThrow(warehouseTransferDTO.toWarehouseId);
            const items = await this.itemsEntries.validateItemsIdsExistance(warehouseTransferDTO.entries);
            this.commandWarehouseTransfer.validateItemsShouldBeInventory(items);
        };
        this.createWarehouseTransfer = async (warehouseTransferDTO) => {
            await this.authorize(warehouseTransferDTO);
            const warehouseTransferModel = await this.transformDTOToModel(warehouseTransferDTO);
            return this.uow.withTransaction(async (trx) => {
                await this.eventPublisher.emitAsync(events_1.events.warehouseTransfer.onCreate, {
                    trx,
                    warehouseTransferDTO,
                });
                const warehouseTransfer = await this.warehouseTransferModel()
                    .query(trx)
                    .upsertGraphAndFetch({
                    ...warehouseTransferModel,
                });
                await this.eventPublisher.emitAsync(events_1.events.warehouseTransfer.onCreated, {
                    trx,
                    warehouseTransfer,
                    warehouseTransferDTO,
                });
                return warehouseTransfer;
            });
        };
    }
};
exports.CreateWarehouseTransfer = CreateWarehouseTransfer;
exports.CreateWarehouseTransfer = CreateWarehouseTransfer = __decorate([
    (0, common_1.Injectable)(),
    __param(6, (0, common_1.Inject)(WarehouseTransfer_1.WarehouseTransfer.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2,
        ItemsEntries_service_1.ItemsEntriesService,
        InventoryCosts_service_1.InventoryItemCostService,
        WarehouseTransferAutoIncrement_1.WarehouseTransferAutoIncrement,
        CommandWarehouseTransfer_1.CommandWarehouseTransfer, Function])
], CreateWarehouseTransfer);
//# sourceMappingURL=CreateWarehouseTransfer.js.map