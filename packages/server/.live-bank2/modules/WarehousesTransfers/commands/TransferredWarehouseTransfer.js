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
exports.TransferredWarehouseTransfer = void 0;
const constants_1 = require("../constants");
const common_1 = require("@nestjs/common");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const WarehouseTransfer_1 = require("../models/WarehouseTransfer");
const ServiceError_1 = require("../../Items/ServiceError");
const events_1 = require("../../../common/events/events");
let TransferredWarehouseTransfer = class TransferredWarehouseTransfer {
    constructor(uow, eventPublisher, warehouseTransferModel) {
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.warehouseTransferModel = warehouseTransferModel;
        this.validate = async (warehouseTransferId, trx) => {
            const oldWarehouseTransfer = await this.warehouseTransferModel()
                .query(trx)
                .findById(warehouseTransferId)
                .forUpdate()
                .throwIfNotFound();
            this.validateWarehouseTransferNotTransferred(oldWarehouseTransfer);
            this.validateWarehouseTranbsferShouldInitiated(oldWarehouseTransfer);
            return oldWarehouseTransfer;
        };
        this.validateWarehouseTransferNotTransferred = (warehouseTransfer) => {
            if (warehouseTransfer.transferDeliveredAt) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.WAREHOUSE_TRANSFER_ALREADY_TRANSFERRED);
            }
        };
        this.validateWarehouseTranbsferShouldInitiated = (warehouseTransfer) => {
            if (!warehouseTransfer.transferInitiatedAt) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.WAREHOUSE_TRANSFER_NOT_INITIATED);
            }
        };
        this.transferredWarehouseTransfer = async (warehouseTransferId) => {
            return this.uow.withTransaction(async (trx) => {
                const oldWarehouseTransfer = await this.validate(warehouseTransferId, trx);
                await this.eventPublisher.emitAsync(events_1.events.warehouseTransfer.onTransfer, {
                    oldWarehouseTransfer,
                    trx,
                });
                const _warehouseTransferUpdated = await this.warehouseTransferModel()
                    .query(trx)
                    .findById(warehouseTransferId)
                    .patch({
                    transferDeliveredAt: new Date(),
                });
                const warehouseTransfer = await this.warehouseTransferModel()
                    .query(trx)
                    .findById(warehouseTransferId)
                    .withGraphFetched('entries');
                await this.eventPublisher.emitAsync(events_1.events.warehouseTransfer.onTransferred, {
                    warehouseTransfer,
                    oldWarehouseTransfer,
                    trx,
                });
                return warehouseTransfer;
            });
        };
    }
};
exports.TransferredWarehouseTransfer = TransferredWarehouseTransfer;
exports.TransferredWarehouseTransfer = TransferredWarehouseTransfer = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(WarehouseTransfer_1.WarehouseTransfer.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2, Function])
], TransferredWarehouseTransfer);
//# sourceMappingURL=TransferredWarehouseTransfer.js.map