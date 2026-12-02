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
exports.DeleteWarehouseService = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const WarehouseValidator_service_1 = require("./WarehouseValidator.service");
const contants_1 = require("../contants");
const Warehouse_model_1 = require("../models/Warehouse.model");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const events_1 = require("../../../common/events/events");
let DeleteWarehouseService = class DeleteWarehouseService {
    constructor(uow, eventPublisher, validator, warehouseModel) {
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.validator = validator;
        this.warehouseModel = warehouseModel;
        this.authorize = async (warehouseId) => {
            await this.validator.validateWarehouseNotOnlyWarehouse(warehouseId);
        };
        this.deleteWarehouse = async (warehouseId) => {
            const oldWarehouse = await this.warehouseModel()
                .query()
                .findById(warehouseId)
                .throwIfNotFound();
            await this.authorize(warehouseId);
            return this.uow.withTransaction(async (trx) => {
                const eventPayload = {
                    warehouseId,
                    oldWarehouse,
                    trx,
                };
                await this.eventPublisher.emitAsync(events_1.events.warehouse.onDelete, eventPayload);
                await this.warehouseModel()
                    .query()
                    .findById(warehouseId)
                    .deleteIfNoRelations({
                    type: contants_1.ERRORS.WAREHOUSE_HAS_ASSOCIATED_TRANSACTIONS,
                    message: 'Warehouse has associated transactions',
                });
                await this.eventPublisher.emitAsync(events_1.events.warehouse.onDeleted, eventPayload);
            });
        };
    }
};
exports.DeleteWarehouseService = DeleteWarehouseService;
exports.DeleteWarehouseService = DeleteWarehouseService = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(Warehouse_model_1.Warehouse.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2,
        WarehouseValidator_service_1.WarehouseValidator, Function])
], DeleteWarehouseService);
//# sourceMappingURL=DeleteWarehouse.service.js.map