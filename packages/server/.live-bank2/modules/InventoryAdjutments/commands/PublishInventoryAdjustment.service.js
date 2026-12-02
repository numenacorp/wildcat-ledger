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
exports.PublishInventoryAdjustmentService = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const moment = require("moment");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const InventoryAdjustment_1 = require("../models/InventoryAdjustment");
const events_1 = require("../../../common/events/events");
const ServiceError_1 = require("../../Items/ServiceError");
const InventoryAdjustments_constants_1 = require("../constants/InventoryAdjustments.constants");
let PublishInventoryAdjustmentService = class PublishInventoryAdjustmentService {
    constructor(eventEmitter, uow, inventoryAdjustmentModel) {
        this.eventEmitter = eventEmitter;
        this.uow = uow;
        this.inventoryAdjustmentModel = inventoryAdjustmentModel;
    }
    async publishInventoryAdjustment(inventoryAdjustmentId) {
        return this.uow.withTransaction(async (trx) => {
            const oldInventoryAdjustment = await this.validate(inventoryAdjustmentId, trx);
            await this.eventEmitter.emitAsync(events_1.events.inventoryAdjustment.onPublishing, {
                trx,
                oldInventoryAdjustment,
            });
            await this.inventoryAdjustmentModel()
                .query(trx)
                .findById(inventoryAdjustmentId)
                .patch({
                publishedAt: moment().toMySqlDateTime(),
            });
            const inventoryAdjustment = await this.inventoryAdjustmentModel()
                .query(trx)
                .findById(inventoryAdjustmentId)
                .withGraphFetched('entries');
            await this.eventEmitter.emitAsync(events_1.events.inventoryAdjustment.onPublished, {
                inventoryAdjustmentId,
                inventoryAdjustment,
                oldInventoryAdjustment,
                trx,
            });
        });
    }
    async validate(inventoryAdjustmentId, trx) {
        const oldInventoryAdjustment = await this.inventoryAdjustmentModel()
            .query(trx)
            .findById(inventoryAdjustmentId)
            .forUpdate()
            .throwIfNotFound();
        this.validateAdjustmentTransactionsNotPublished(oldInventoryAdjustment);
        return oldInventoryAdjustment;
    }
    throwIfAdjustmentNotFound(inventoryAdjustment) {
        if (!inventoryAdjustment) {
            throw new ServiceError_1.ServiceError(InventoryAdjustments_constants_1.ERRORS.INVENTORY_ADJUSTMENT_NOT_FOUND);
        }
    }
    validateAdjustmentTransactionsNotPublished(oldInventoryAdjustment) {
        if (oldInventoryAdjustment.isPublished) {
            throw new ServiceError_1.ServiceError(InventoryAdjustments_constants_1.ERRORS.INVENTORY_ADJUSTMENT_ALREADY_PUBLISHED);
        }
    }
};
exports.PublishInventoryAdjustmentService = PublishInventoryAdjustmentService;
exports.PublishInventoryAdjustmentService = PublishInventoryAdjustmentService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(InventoryAdjustment_1.InventoryAdjustment.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork, Function])
], PublishInventoryAdjustmentService);
//# sourceMappingURL=PublishInventoryAdjustment.service.js.map