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
exports.WarehousesController = void 0;
const common_1 = require("@nestjs/common");
const WarehousesApplication_service_1 = require("./WarehousesApplication.service");
const swagger_1 = require("@nestjs/swagger");
const Warehouse_dto_1 = require("./dtos/Warehouse.dto");
const WarehouseResponse_dto_1 = require("./dtos/WarehouseResponse.dto");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const RequireSubscriptionFeature_decorator_1 = require("../Subscription/decorators/RequireSubscriptionFeature.decorator");
const SubscriptionFeatures_1 = require("../Subscription/SubscriptionFeatures");
let WarehousesController = class WarehousesController {
    constructor(warehousesApplication) {
        this.warehousesApplication = warehousesApplication;
    }
    createWarehouse(createWarehouseDTO) {
        return this.warehousesApplication.createWarehouse(createWarehouseDTO);
    }
    editWarehouse(warehouseId, editWarehouseDTO) {
        return this.warehousesApplication.editWarehouse(Number(warehouseId), editWarehouseDTO);
    }
    deleteWarehouse(warehouseId) {
        return this.warehousesApplication.deleteWarehouse(Number(warehouseId));
    }
    getWarehouse(warehouseId) {
        return this.warehousesApplication.getWarehouse(Number(warehouseId));
    }
    getWarehouses() {
        return this.warehousesApplication.getWarehouses();
    }
    activateWarehouses() {
        return this.warehousesApplication.activateWarehouses();
    }
    markWarehousePrimary(warehouseId) {
        return this.warehousesApplication.markWarehousePrimary(Number(warehouseId));
    }
};
exports.WarehousesController = WarehousesController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create a warehouse' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Warehouse_dto_1.CreateWarehouseDto]),
    __metadata("design:returntype", void 0)
], WarehousesController.prototype, "createWarehouse", null);
__decorate([
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Warehouse_dto_1.EditWarehouseDto]),
    __metadata("design:returntype", void 0)
], WarehousesController.prototype, "editWarehouse", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete a warehouse' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], WarehousesController.prototype, "deleteWarehouse", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get a warehouse' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The warehouse details have been successfully retrieved.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(WarehouseResponse_dto_1.WarehouseResponseDto) },
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], WarehousesController.prototype, "getWarehouse", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get all warehouses' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The warehouses have been successfully retrieved.',
        schema: {
            type: 'array',
            items: { $ref: (0, swagger_1.getSchemaPath)(WarehouseResponse_dto_1.WarehouseResponseDto) },
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], WarehousesController.prototype, "getWarehouses", null);
__decorate([
    (0, common_1.Post)('activate'),
    (0, swagger_1.ApiOperation)({ summary: 'Activate a warehouse' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], WarehousesController.prototype, "activateWarehouses", null);
__decorate([
    (0, common_1.Put)(':id/mark-primary'),
    (0, swagger_1.ApiOperation)({ summary: 'Mark a warehouse as primary' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], WarehousesController.prototype, "markWarehousePrimary", null);
exports.WarehousesController = WarehousesController = __decorate([
    (0, common_1.Controller)('warehouses'),
    (0, swagger_1.ApiTags)('Warehouses'),
    (0, RequireSubscriptionFeature_decorator_1.RequireSubscriptionFeature)(SubscriptionFeatures_1.SubscriptionFeature.Warehouses),
    (0, swagger_1.ApiExtraModels)(WarehouseResponse_dto_1.WarehouseResponseDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    __metadata("design:paramtypes", [WarehousesApplication_service_1.WarehousesApplication])
], WarehousesController);
//# sourceMappingURL=Warehouses.controller.js.map