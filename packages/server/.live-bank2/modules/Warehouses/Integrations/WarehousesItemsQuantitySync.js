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
exports.WarehousesItemsQuantitySync = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const WarehousesItemsQuantity_1 = require("./WarehousesItemsQuantity");
const ItemWarehouseQuantity_1 = require("../models/ItemWarehouseQuantity");
let WarehousesItemsQuantitySync = class WarehousesItemsQuantitySync {
    constructor(itemWarehouseQuantityModel) {
        this.itemWarehouseQuantityModel = itemWarehouseQuantityModel;
        this.getReverseWarehousesItemsQuantityChanges = (inventoryTransactions) => {
            const warehouseItemsQuantity = WarehousesItemsQuantity_1.WarehousesItemsQuantity.fromInventoryTransaction(inventoryTransactions);
            return warehouseItemsQuantity.reverse().toArray();
        };
        this.getWarehousesItemsQuantityChange = (inventoryTransactions) => {
            const warehouseItemsQuantity = WarehousesItemsQuantity_1.WarehousesItemsQuantity.fromInventoryTransaction(inventoryTransactions);
            return warehouseItemsQuantity.toArray();
        };
        this.mutateWarehousesItemsQuantity = async (warehousesItemsQuantity, trx) => {
            const mutationsOpers = warehousesItemsQuantity.map((change) => this.mutateWarehouseItemQuantity(change, trx));
            await Promise.all(mutationsOpers);
        };
        this.mutateWarehouseItemQuantity = async (warehouseItemQuantity, trx) => {
            const itemWarehouseQuantity = await this.itemWarehouseQuantityModel()
                .query(trx)
                .where('itemId', warehouseItemQuantity.itemId)
                .where('warehouseId', warehouseItemQuantity.warehouseId)
                .first();
            if (itemWarehouseQuantity) {
                await this.itemWarehouseQuantityModel().query(trx).changeAmount({
                    itemId: warehouseItemQuantity.itemId,
                    warehouseId: warehouseItemQuantity.warehouseId,
                }, 'quantityOnHand', warehouseItemQuantity.amount);
            }
            else {
                await this.itemWarehouseQuantityModel()
                    .query(trx)
                    .insert({
                    ...(0, lodash_1.omit)(warehouseItemQuantity, ['amount']),
                    quantityOnHand: warehouseItemQuantity.amount,
                });
            }
        };
        this.mutateWarehousesItemsQuantityFromTransactions = async (inventoryTransactions, trx) => {
            const changes = this.getWarehousesItemsQuantityChange(inventoryTransactions);
            await this.mutateWarehousesItemsQuantity(changes, trx);
        };
        this.reverseWarehousesItemsQuantityFromTransactions = async (inventoryTransactions, trx) => {
            const changes = this.getReverseWarehousesItemsQuantityChanges(inventoryTransactions);
            await this.mutateWarehousesItemsQuantity(changes, trx);
        };
    }
};
exports.WarehousesItemsQuantitySync = WarehousesItemsQuantitySync;
exports.WarehousesItemsQuantitySync = WarehousesItemsQuantitySync = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(ItemWarehouseQuantity_1.ItemWarehouseQuantity.name)),
    __metadata("design:paramtypes", [Function])
], WarehousesItemsQuantitySync);
//# sourceMappingURL=WarehousesItemsQuantitySync.js.map