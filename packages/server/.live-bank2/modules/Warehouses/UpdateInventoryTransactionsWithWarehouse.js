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
exports.UpdateInventoryTransactionsWithWarehouse = void 0;
const common_1 = require("@nestjs/common");
const InventoryTransaction_1 = require("../InventoryCost/models/InventoryTransaction");
let UpdateInventoryTransactionsWithWarehouse = class UpdateInventoryTransactionsWithWarehouse {
    constructor(inventoryTransactionModel) {
        this.inventoryTransactionModel = inventoryTransactionModel;
        this.run = async (primaryWarehouseId) => {
            await this.inventoryTransactionModel().query().update({
                warehouseId: primaryWarehouseId,
            });
        };
    }
};
exports.UpdateInventoryTransactionsWithWarehouse = UpdateInventoryTransactionsWithWarehouse;
exports.UpdateInventoryTransactionsWithWarehouse = UpdateInventoryTransactionsWithWarehouse = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(InventoryTransaction_1.InventoryTransaction.name)),
    __metadata("design:paramtypes", [Function])
], UpdateInventoryTransactionsWithWarehouse);
//# sourceMappingURL=UpdateInventoryTransactionsWithWarehouse.js.map