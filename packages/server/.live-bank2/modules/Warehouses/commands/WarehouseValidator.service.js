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
exports.WarehouseValidator = void 0;
const ServiceError_1 = require("../../Items/ServiceError");
const common_1 = require("@nestjs/common");
const common_2 = require("@nestjs/common");
const contants_1 = require("../contants");
const Warehouse_model_1 = require("../models/Warehouse.model");
let WarehouseValidator = class WarehouseValidator {
    constructor(warehouseModel) {
        this.warehouseModel = warehouseModel;
        this.validateWarehouseNotOnlyWarehouse = async (warehouseId) => {
            const warehouses = await this.warehouseModel()
                .query()
                .whereNot('id', warehouseId);
            if (warehouses.length === 0) {
                throw new ServiceError_1.ServiceError(contants_1.ERRORS.COULD_NOT_DELETE_ONLY_WAERHOUSE);
            }
        };
        this.validateWarehouseCodeUnique = async (code, exceptWarehouseId) => {
            const warehouse = await this.warehouseModel()
                .query()
                .onBuild((query) => {
                query.select(['id']);
                query.where('code', code);
                if (exceptWarehouseId) {
                    query.whereNot('id', exceptWarehouseId);
                }
            })
                .first();
            if (warehouse) {
                throw new ServiceError_1.ServiceError(contants_1.ERRORS.WAREHOUSE_CODE_NOT_UNIQUE);
            }
        };
    }
};
exports.WarehouseValidator = WarehouseValidator;
exports.WarehouseValidator = WarehouseValidator = __decorate([
    (0, common_2.Injectable)(),
    __param(0, (0, common_1.Inject)(Warehouse_model_1.Warehouse.name)),
    __metadata("design:paramtypes", [Function])
], WarehouseValidator);
//# sourceMappingURL=WarehouseValidator.service.js.map