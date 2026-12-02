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
exports.EstimatesActivateWarehouses = void 0;
const ItemEntry_1 = require("../../TransactionItemEntry/models/ItemEntry");
const SaleEstimate_1 = require("../../SaleEstimates/models/SaleEstimate");
const common_1 = require("@nestjs/common");
let EstimatesActivateWarehouses = class EstimatesActivateWarehouses {
    constructor(saleEstimateModel, itemEntryModel) {
        this.saleEstimateModel = saleEstimateModel;
        this.itemEntryModel = itemEntryModel;
        this.updateEstimatesWithWarehouse = async (primaryWarehouse) => {
            await this.saleEstimateModel()
                .query()
                .update({ warehouseId: primaryWarehouse.id });
            await this.itemEntryModel()
                .query()
                .where('referenceType', 'SaleEstimate')
                .update({
                warehouseId: primaryWarehouse.id,
            });
        };
    }
};
exports.EstimatesActivateWarehouses = EstimatesActivateWarehouses;
exports.EstimatesActivateWarehouses = EstimatesActivateWarehouses = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(SaleEstimate_1.SaleEstimate.name)),
    __param(1, (0, common_1.Inject)(ItemEntry_1.ItemEntry.name)),
    __metadata("design:paramtypes", [Function, Function])
], EstimatesActivateWarehouses);
//# sourceMappingURL=EstimateWarehousesActivate.js.map