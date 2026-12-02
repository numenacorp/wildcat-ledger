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
exports.GetItemWarehouses = void 0;
const GettItemWarehouseTransformer_1 = require("./GettItemWarehouseTransformer");
const common_1 = require("@nestjs/common");
const ItemWarehouseQuantity_1 = require("../models/ItemWarehouseQuantity");
const Item_1 = require("../../Items/models/Item");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
let GetItemWarehouses = class GetItemWarehouses {
    constructor(itemWarehouseQuantityModel, itemModel, transformer) {
        this.itemWarehouseQuantityModel = itemWarehouseQuantityModel;
        this.itemModel = itemModel;
        this.transformer = transformer;
        this.getItemWarehouses = async (itemId) => {
            const _item = await this.itemModel()
                .query()
                .findById(itemId)
                .throwIfNotFound();
            const itemWarehouses = await this.itemWarehouseQuantityModel()
                .query()
                .where('itemId', itemId)
                .withGraphFetched('warehouse');
            return this.transformer.transform(itemWarehouses, new GettItemWarehouseTransformer_1.GetItemWarehouseTransformer());
        };
    }
};
exports.GetItemWarehouses = GetItemWarehouses;
exports.GetItemWarehouses = GetItemWarehouses = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(ItemWarehouseQuantity_1.ItemWarehouseQuantity.name)),
    __param(1, (0, common_1.Inject)(Item_1.Item.name)),
    __metadata("design:paramtypes", [Function, Function, TransformerInjectable_service_1.TransformerInjectable])
], GetItemWarehouses);
//# sourceMappingURL=GetItemWarehouses.js.map