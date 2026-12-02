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
exports.CommandWarehouseTransfer = void 0;
const common_1 = require("@nestjs/common");
const constants_1 = require("../constants");
const WarehouseTransfer_1 = require("../models/WarehouseTransfer");
const ServiceError_1 = require("../../Items/ServiceError");
const Warehouse_model_1 = require("../../Warehouses/models/Warehouse.model");
let CommandWarehouseTransfer = class CommandWarehouseTransfer {
    constructor(warehouseModel, warehouseTransferModel) {
        this.warehouseModel = warehouseModel;
        this.warehouseTransferModel = warehouseTransferModel;
        this.throwIfTransferNotFound = (warehouseTransfer) => {
            if (!warehouseTransfer) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.WAREHOUSE_TRANSFER_NOT_FOUND);
            }
        };
        this.validateItemsShouldBeInventory = (items) => {
            const nonInventoryItems = items.filter((item) => item.type !== 'inventory');
            if (nonInventoryItems.length > 0) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.WAREHOUSE_TRANSFER_ITEMS_SHOULD_BE_INVENTORY);
            }
        };
        this.getToWarehouseOrThrow = async (fromWarehouseId) => {
            const warehouse = await this.warehouseModel()
                .query()
                .findById(fromWarehouseId);
            if (!warehouse) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.TO_WAREHOUSE_NOT_FOUND);
            }
            return warehouse;
        };
        this.getFromWarehouseOrThrow = async (fromWarehouseId) => {
            const warehouse = await this.warehouseModel()
                .query()
                .findById(fromWarehouseId);
            if (!warehouse) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.FROM_WAREHOUSE_NOT_FOUND);
            }
            return warehouse;
        };
    }
    async getWarehouseTransferOrThrowNotFound(branchId) {
        const foundTransfer = await this.warehouseTransferModel()
            .query()
            .findById(branchId);
        if (!foundTransfer) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.WAREHOUSE_TRANSFER_NOT_FOUND);
        }
        return foundTransfer;
    }
    validateWarehouseFromToNotSame(warehouseTransferDTO) {
        if (warehouseTransferDTO.fromWarehouseId ===
            warehouseTransferDTO.toWarehouseId) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.WAREHOUSES_TRANSFER_SHOULD_NOT_BE_SAME);
        }
    }
};
exports.CommandWarehouseTransfer = CommandWarehouseTransfer;
exports.CommandWarehouseTransfer = CommandWarehouseTransfer = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Warehouse_model_1.Warehouse.name)),
    __param(1, (0, common_1.Inject)(WarehouseTransfer_1.WarehouseTransfer.name)),
    __metadata("design:paramtypes", [Function, Function])
], CommandWarehouseTransfer);
//# sourceMappingURL=CommandWarehouseTransfer.js.map