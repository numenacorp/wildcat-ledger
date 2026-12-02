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
exports.EditWarehouse = void 0;
const common_1 = require("@nestjs/common");
const WarehouseValidator_service_1 = require("./WarehouseValidator.service");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const Warehouse_model_1 = require("../models/Warehouse.model");
const events_1 = require("../../../common/events/events");
let EditWarehouse = class EditWarehouse {
    constructor(uow, eventPublisher, validator, warehouseModel) {
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.validator = validator;
        this.warehouseModel = warehouseModel;
        this.authorize = async (warehouseDTO, warehouseId) => {
            if (warehouseDTO.code) {
                await this.validator.validateWarehouseCodeUnique(warehouseDTO.code, warehouseId);
            }
        };
        this.editWarehouse = async (warehouseId, warehouseDTO) => {
            await this.authorize(warehouseDTO, warehouseId);
            return this.uow.withTransaction(async (trx) => {
                await this.eventPublisher.emitAsync(events_1.events.warehouse.onEdit, {
                    warehouseId,
                    warehouseDTO,
                    trx,
                });
                const warehouse = await this.warehouseModel()
                    .query()
                    .patchAndFetchById(warehouseId, {
                    ...warehouseDTO,
                });
                await this.eventPublisher.emitAsync(events_1.events.warehouse.onEdited, {
                    warehouse,
                    warehouseDTO,
                    trx,
                });
                return warehouse;
            });
        };
    }
};
exports.EditWarehouse = EditWarehouse;
exports.EditWarehouse = EditWarehouse = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(Warehouse_model_1.Warehouse.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2,
        WarehouseValidator_service_1.WarehouseValidator, Function])
], EditWarehouse);
//# sourceMappingURL=EditWarehouse.service.js.map