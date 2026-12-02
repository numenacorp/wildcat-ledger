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
exports.GetWarehouse = void 0;
const common_1 = require("@nestjs/common");
const Warehouse_model_1 = require("../models/Warehouse.model");
let GetWarehouse = class GetWarehouse {
    constructor(warehouseModel) {
        this.warehouseModel = warehouseModel;
        this.getWarehouse = async (warehouseId) => {
            const warehouse = await this.warehouseModel()
                .query()
                .findById(warehouseId)
                .throwIfNotFound();
            return warehouse;
        };
    }
};
exports.GetWarehouse = GetWarehouse;
exports.GetWarehouse = GetWarehouse = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Warehouse_model_1.Warehouse.name)),
    __metadata("design:paramtypes", [Function])
], GetWarehouse);
//# sourceMappingURL=GetWarehouse.js.map