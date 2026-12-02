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
exports.WarehousesApplication = void 0;
const ActivateWarehouses_service_1 = require("./commands/ActivateWarehouses.service");
const CreateWarehouse_service_1 = require("./commands/CreateWarehouse.service");
const DeleteWarehouse_service_1 = require("./commands/DeleteWarehouse.service");
const EditWarehouse_service_1 = require("./commands/EditWarehouse.service");
const GetWarehouse_1 = require("./queries/GetWarehouse");
const GetWarehouses_1 = require("./queries/GetWarehouses");
const GetItemWarehouses_1 = require("./Items/GetItemWarehouses");
const WarehouseMarkPrimary_service_1 = require("./commands/WarehouseMarkPrimary.service");
const common_1 = require("@nestjs/common");
let WarehousesApplication = class WarehousesApplication {
    constructor(createWarehouseService, editWarehouseService, deleteWarehouseService, getWarehouseService, getWarehousesService, activateWarehousesService, markWarehousePrimaryService, getItemWarehousesService) {
        this.createWarehouseService = createWarehouseService;
        this.editWarehouseService = editWarehouseService;
        this.deleteWarehouseService = deleteWarehouseService;
        this.getWarehouseService = getWarehouseService;
        this.getWarehousesService = getWarehousesService;
        this.activateWarehousesService = activateWarehousesService;
        this.markWarehousePrimaryService = markWarehousePrimaryService;
        this.getItemWarehousesService = getItemWarehousesService;
        this.createWarehouse = (createWarehouseDTO) => {
            return this.createWarehouseService.createWarehouse(createWarehouseDTO);
        };
        this.editWarehouse = (warehouseId, editWarehouseDTO) => {
            return this.editWarehouseService.editWarehouse(warehouseId, editWarehouseDTO);
        };
        this.deleteWarehouse = (warehouseId) => {
            return this.deleteWarehouseService.deleteWarehouse(warehouseId);
        };
        this.getWarehouse = (warehouseId) => {
            return this.getWarehouseService.getWarehouse(warehouseId);
        };
        this.getWarehouses = () => {
            return this.getWarehousesService.getWarehouses();
        };
        this.activateWarehouses = () => {
            return this.activateWarehousesService.activateWarehouses();
        };
        this.markWarehousePrimary = (warehouseId) => {
            return this.markWarehousePrimaryService.markAsPrimary(warehouseId);
        };
        this.getItemWarehouses = (itemId) => {
            return this.getItemWarehousesService.getItemWarehouses(itemId);
        };
    }
};
exports.WarehousesApplication = WarehousesApplication;
exports.WarehousesApplication = WarehousesApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreateWarehouse_service_1.CreateWarehouse,
        EditWarehouse_service_1.EditWarehouse,
        DeleteWarehouse_service_1.DeleteWarehouseService,
        GetWarehouse_1.GetWarehouse,
        GetWarehouses_1.GetWarehouses,
        ActivateWarehouses_service_1.ActivateWarehousesService,
        WarehouseMarkPrimary_service_1.WarehouseMarkPrimary,
        GetItemWarehouses_1.GetItemWarehouses])
], WarehousesApplication);
//# sourceMappingURL=WarehousesApplication.service.js.map