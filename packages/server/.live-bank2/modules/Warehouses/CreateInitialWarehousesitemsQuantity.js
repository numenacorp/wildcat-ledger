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
exports.CreateInitialWarehousesItemsQuantity = void 0;
const WarehousesItemsQuantitySync_1 = require("./Integrations/WarehousesItemsQuantitySync");
const common_1 = require("@nestjs/common");
const Item_1 = require("../Items/models/Item");
let CreateInitialWarehousesItemsQuantity = class CreateInitialWarehousesItemsQuantity {
    constructor(warehousesItemsQuantitySync, itemModel) {
        this.warehousesItemsQuantitySync = warehousesItemsQuantitySync;
        this.itemModel = itemModel;
        this.getWarehousesItemsChanges = (items, primaryWarehouseId) => {
            return items
                .filter((item) => item.quantityOnHand)
                .map((item) => ({
                itemId: item.id,
                warehouseId: primaryWarehouseId,
                amount: item.quantityOnHand,
            }));
        };
        this.run = async (primaryWarehouseId, trx) => {
            const items = await this.itemModel().query(trx).where('type', 'Inventory');
            const warehousesChanges = this.getWarehousesItemsChanges(items, primaryWarehouseId);
            await this.warehousesItemsQuantitySync.mutateWarehousesItemsQuantity(warehousesChanges, trx);
        };
    }
};
exports.CreateInitialWarehousesItemsQuantity = CreateInitialWarehousesItemsQuantity;
exports.CreateInitialWarehousesItemsQuantity = CreateInitialWarehousesItemsQuantity = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(Item_1.Item.name)),
    __metadata("design:paramtypes", [WarehousesItemsQuantitySync_1.WarehousesItemsQuantitySync, Function])
], CreateInitialWarehousesItemsQuantity);
//# sourceMappingURL=CreateInitialWarehousesitemsQuantity.js.map