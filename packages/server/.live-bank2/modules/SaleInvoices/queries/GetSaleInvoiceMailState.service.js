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
exports.GetSaleInvoiceMailState = void 0;
const common_1 = require("@nestjs/common");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const GetSaleInvoiceMailState_transformer_1 = require("./GetSaleInvoiceMailState.transformer");
const SendInvoiceInvoiceMailCommon_service_1 = require("../commands/SendInvoiceInvoiceMailCommon.service");
const SaleInvoice_1 = require("../models/SaleInvoice");
let GetSaleInvoiceMailState = class GetSaleInvoiceMailState {
    constructor(transformer, invoiceMail, saleInvoiceModel) {
        this.transformer = transformer;
        this.invoiceMail = invoiceMail;
        this.saleInvoiceModel = saleInvoiceModel;
    }
    async getInvoiceMailState(saleInvoiceId) {
        const saleInvoice = await this.saleInvoiceModel()
            .query()
            .findById(saleInvoiceId)
            .withGraphFetched('customer')
            .withGraphFetched('entries.item')
            .withGraphFetched('pdfTemplate')
            .throwIfNotFound();
        const mailOptions = await this.invoiceMail.getInvoiceMailOptions(saleInvoiceId);
        const transformed = await this.transformer.transform(saleInvoice, new GetSaleInvoiceMailState_transformer_1.GetSaleInvoiceMailStateTransformer(), {
            mailOptions,
        });
        return transformed;
    }
};
exports.GetSaleInvoiceMailState = GetSaleInvoiceMailState;
exports.GetSaleInvoiceMailState = GetSaleInvoiceMailState = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(SaleInvoice_1.SaleInvoice.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable,
        SendInvoiceInvoiceMailCommon_service_1.SendSaleInvoiceMailCommon, Function])
], GetSaleInvoiceMailState);
//# sourceMappingURL=GetSaleInvoiceMailState.service.js.map