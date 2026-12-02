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
exports.GetInventoryAdjustmentService = void 0;
const common_1 = require("@nestjs/common");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const InventoryAdjustment_1 = require("../models/InventoryAdjustment");
const InventoryAdjustmentTransformer_1 = require("../InventoryAdjustmentTransformer");
let GetInventoryAdjustmentService = class GetInventoryAdjustmentService {
    constructor(transformer, inventoryAdjustmentModel) {
        this.transformer = transformer;
        this.inventoryAdjustmentModel = inventoryAdjustmentModel;
    }
    async getInventoryAdjustment(inventoryAdjustmentId) {
        const inventoryAdjustment = await this.inventoryAdjustmentModel()
            .query()
            .findById(inventoryAdjustmentId)
            .withGraphFetched('entries.item')
            .withGraphFetched('adjustmentAccount')
            .throwIfNotFound();
        return this.transformer.transform(inventoryAdjustment, new InventoryAdjustmentTransformer_1.InventoryAdjustmentTransformer());
    }
};
exports.GetInventoryAdjustmentService = GetInventoryAdjustmentService;
exports.GetInventoryAdjustmentService = GetInventoryAdjustmentService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(InventoryAdjustment_1.InventoryAdjustment.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable, Function])
], GetInventoryAdjustmentService);
//# sourceMappingURL=GetInventoryAdjustment.service.js.map