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
exports.GetWarehouseTransfer = void 0;
const WarehouseTransferTransfomer_1 = require("./WarehouseTransferTransfomer");
const common_1 = require("@nestjs/common");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const WarehouseTransfer_1 = require("../models/WarehouseTransfer");
let GetWarehouseTransfer = class GetWarehouseTransfer {
    constructor(transformer, warehouseTransferModel) {
        this.transformer = transformer;
        this.warehouseTransferModel = warehouseTransferModel;
        this.getWarehouseTransfer = async (warehouseTransferId) => {
            const warehouseTransfer = await this.warehouseTransferModel()
                .query()
                .findById(warehouseTransferId)
                .withGraphFetched('entries.item')
                .withGraphFetched('fromWarehouse')
                .withGraphFetched('toWarehouse')
                .throwIfNotFound();
            return this.transformer.transform(warehouseTransfer, new WarehouseTransferTransfomer_1.WarehouseTransferTransformer());
        };
    }
};
exports.GetWarehouseTransfer = GetWarehouseTransfer;
exports.GetWarehouseTransfer = GetWarehouseTransfer = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(WarehouseTransfer_1.WarehouseTransfer.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable, Function])
], GetWarehouseTransfer);
//# sourceMappingURL=GetWarehouseTransfer.js.map