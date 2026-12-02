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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ActivateWarehousesService = void 0;
const common_1 = require("@nestjs/common");
const CreateInitialWarehouse_service_1 = require("./CreateInitialWarehouse.service");
const WarehousesSettings_1 = require("../WarehousesSettings");
const contants_1 = require("../contants");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const ServiceError_1 = require("../../Items/ServiceError");
const events_1 = require("../../../common/events/events");
let ActivateWarehousesService = class ActivateWarehousesService {
    constructor(uow, eventEmitter, createInitialWarehouse, settings) {
        this.uow = uow;
        this.eventEmitter = eventEmitter;
        this.createInitialWarehouse = createInitialWarehouse;
        this.settings = settings;
    }
    throwIfWarehousesActivated(isActivated) {
        if (isActivated) {
            throw new ServiceError_1.ServiceError(contants_1.ERRORS.MUTLI_WAREHOUSES_ALREADY_ACTIVATED);
        }
    }
    async activateWarehouses() {
        const isActivated = await this.settings.isMultiWarehousesActive();
        this.throwIfWarehousesActivated(isActivated);
        return this.uow.withTransaction(async (trx) => {
            await this.eventEmitter.emitAsync(events_1.events.warehouse.onActivate, { trx });
            const primaryWarehouse = await this.createInitialWarehouse.createInitialWarehouse();
            this.settings.markMutliwarehoussAsActivated();
            await this.eventEmitter.emitAsync(events_1.events.warehouse.onActivated, {
                primaryWarehouse,
                trx,
            });
        });
    }
};
exports.ActivateWarehousesService = ActivateWarehousesService;
exports.ActivateWarehousesService = ActivateWarehousesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2,
        CreateInitialWarehouse_service_1.CreateInitialWarehouse,
        WarehousesSettings_1.WarehousesSettings])
], ActivateWarehousesService);
//# sourceMappingURL=ActivateWarehouses.service.js.map