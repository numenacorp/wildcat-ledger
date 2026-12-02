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
exports.GetSaleReceiptMailStateService = void 0;
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const common_1 = require("@nestjs/common");
const SaleReceiptMailNotification_1 = require("../commands/SaleReceiptMailNotification");
const SaleReceipt_1 = require("../models/SaleReceipt");
const GetSaleReceiptMailState_transformer_1 = require("./GetSaleReceiptMailState.transformer");
let GetSaleReceiptMailStateService = class GetSaleReceiptMailStateService {
    constructor(transformer, receiptMail, saleReceiptModel) {
        this.transformer = transformer;
        this.receiptMail = receiptMail;
        this.saleReceiptModel = saleReceiptModel;
    }
    async getMailState(saleReceiptId) {
        const saleReceipt = await this.saleReceiptModel()
            .query()
            .findById(saleReceiptId)
            .withGraphFetched('entries.item')
            .withGraphFetched('customer')
            .throwIfNotFound();
        const mailOptions = await this.receiptMail.getMailOptions(saleReceiptId);
        return this.transformer.transform(saleReceipt, new GetSaleReceiptMailState_transformer_1.GetSaleReceiptMailStateTransformer(), { mailOptions });
    }
};
exports.GetSaleReceiptMailStateService = GetSaleReceiptMailStateService;
exports.GetSaleReceiptMailStateService = GetSaleReceiptMailStateService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(SaleReceipt_1.SaleReceipt.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable,
        SaleReceiptMailNotification_1.SaleReceiptMailNotification, Function])
], GetSaleReceiptMailStateService);
//# sourceMappingURL=GetSaleReceiptMailState.service.js.map