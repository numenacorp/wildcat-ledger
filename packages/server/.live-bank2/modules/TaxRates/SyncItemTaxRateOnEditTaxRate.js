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
exports.SyncItemTaxRateOnEditTaxRate = void 0;
const common_1 = require("@nestjs/common");
const Item_1 = require("../Items/models/Item");
let SyncItemTaxRateOnEditTaxRate = class SyncItemTaxRateOnEditTaxRate {
    constructor(itemModel) {
        this.itemModel = itemModel;
        this.updateItemSellTaxRate = async (oldSellTaxRateId, sellTaxRateId, _trx) => {
            if (oldSellTaxRateId === sellTaxRateId)
                return;
            await this.itemModel()
                .query()
                .where('sellTaxRateId', oldSellTaxRateId)
                .update({
                sellTaxRateId,
            });
        };
        this.updateItemPurchaseTaxRate = async (oldPurchaseTaxRateId, purchaseTaxRateId, trx) => {
            if (oldPurchaseTaxRateId === purchaseTaxRateId)
                return;
            await this.itemModel()
                .query(trx)
                .where('purchaseTaxRateId', oldPurchaseTaxRateId)
                .update({
                purchaseTaxRateId,
            });
        };
    }
};
exports.SyncItemTaxRateOnEditTaxRate = SyncItemTaxRateOnEditTaxRate;
exports.SyncItemTaxRateOnEditTaxRate = SyncItemTaxRateOnEditTaxRate = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Item_1.Item.name)),
    __metadata("design:paramtypes", [Function])
], SyncItemTaxRateOnEditTaxRate);
//# sourceMappingURL=SyncItemTaxRateOnEditTaxRate.js.map