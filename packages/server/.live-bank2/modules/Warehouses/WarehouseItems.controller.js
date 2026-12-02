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
exports.WarehouseItemsController = void 0;
const common_1 = require("@nestjs/common");
const WarehousesApplication_service_1 = require("./WarehousesApplication.service");
const swagger_1 = require("@nestjs/swagger");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const ItemWarehousesResponse_dto_1 = require("./Items/dtos/ItemWarehousesResponse.dto");
let WarehouseItemsController = class WarehouseItemsController {
    constructor(warehousesApplication) {
        this.warehousesApplication = warehousesApplication;
    }
    getItemWarehouses(itemId) {
        return this.warehousesApplication.getItemWarehouses(Number(itemId));
    }
};
exports.WarehouseItemsController = WarehouseItemsController;
__decorate([
    (0, common_1.Get)(':id/warehouses'),
    (0, swagger_1.ApiOperation)({
        summary: 'Retrieves the item associated warehouses.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The item associated warehouses have been successfully retrieved.',
        schema: {
            type: 'array',
            items: { $ref: (0, swagger_1.getSchemaPath)(ItemWarehousesResponse_dto_1.ItemWarehousesResponseDto) },
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The item not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'The item id',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], WarehouseItemsController.prototype, "getItemWarehouses", null);
exports.WarehouseItemsController = WarehouseItemsController = __decorate([
    (0, common_1.Controller)('items'),
    (0, swagger_1.ApiTags)('Warehouses'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, swagger_1.ApiExtraModels)(ItemWarehousesResponse_dto_1.ItemWarehousesResponseDto),
    __metadata("design:paramtypes", [WarehousesApplication_service_1.WarehousesApplication])
], WarehouseItemsController);
//# sourceMappingURL=WarehouseItems.controller.js.map