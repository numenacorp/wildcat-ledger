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
exports.ValidateWarehouseExistance = void 0;
const lodash_1 = require("lodash");
const common_1 = require("@nestjs/common");
const constants_1 = require("./constants");
const ServiceError_1 = require("../../Items/ServiceError");
const Warehouse_model_1 = require("../models/Warehouse.model");
let ValidateWarehouseExistance = class ValidateWarehouseExistance {
    constructor(warehouseModel) {
        this.warehouseModel = warehouseModel;
        this.validateWarehouseIdExistance = (transDTO, entries = []) => {
            const notAssignedWarehouseEntries = entries.filter((e) => !e.warehouseId);
            if (notAssignedWarehouseEntries.length > 0 && !transDTO.warehouseId) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.WAREHOUSE_ID_NOT_FOUND);
            }
            if (entries.length === 0 && !transDTO.warehouseId) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.WAREHOUSE_ID_NOT_FOUND);
            }
        };
        this.validateWarehouseExistance = (warehouseId) => {
            const warehouse = this.warehouseModel().query().findById(warehouseId);
            if (!warehouse) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.WAREHOUSE_ID_NOT_FOUND);
            }
        };
        this.validateItemEntriesWarehousesExistance = async (entries) => {
            const entriesWarehousesIds = (0, lodash_1.chain)(entries)
                .filter((e) => !!e.warehouseId)
                .map((e) => e.warehouseId)
                .uniq()
                .value();
            const warehouses = await this.warehouseModel()
                .query()
                .whereIn('id', entriesWarehousesIds);
            const warehousesIds = warehouses.map((e) => e.id);
            const notFoundWarehousesIds = (0, lodash_1.difference)(entriesWarehousesIds, warehousesIds);
            if (notFoundWarehousesIds.length > 0) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.WAREHOUSE_ID_NOT_FOUND);
            }
        };
    }
};
exports.ValidateWarehouseExistance = ValidateWarehouseExistance;
exports.ValidateWarehouseExistance = ValidateWarehouseExistance = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Warehouse_model_1.Warehouse.name)),
    __metadata("design:paramtypes", [Function])
], ValidateWarehouseExistance);
//# sourceMappingURL=ValidateWarehouseExistance.js.map