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
exports.GetSaleReceipt = void 0;
const common_1 = require("@nestjs/common");
const SaleReceiptTransformer_1 = require("./SaleReceiptTransformer");
const SaleReceipt_1 = require("../models/SaleReceipt");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
let GetSaleReceipt = class GetSaleReceipt {
    constructor(saleReceiptModel, transformer) {
        this.saleReceiptModel = saleReceiptModel;
        this.transformer = transformer;
    }
    async getSaleReceipt(saleReceiptId) {
        const saleReceipt = await this.saleReceiptModel()
            .query()
            .findById(saleReceiptId)
            .withGraphFetched('entries.item')
            .withGraphFetched('customer')
            .withGraphFetched('depositAccount')
            .withGraphFetched('branch')
            .withGraphFetched('attachments')
            .throwIfNotFound();
        return this.transformer.transform(saleReceipt, new SaleReceiptTransformer_1.SaleReceiptTransformer());
    }
};
exports.GetSaleReceipt = GetSaleReceipt;
exports.GetSaleReceipt = GetSaleReceipt = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(SaleReceipt_1.SaleReceipt.name)),
    __metadata("design:paramtypes", [Function, TransformerInjectable_service_1.TransformerInjectable])
], GetSaleReceipt);
//# sourceMappingURL=GetSaleReceipt.service.js.map