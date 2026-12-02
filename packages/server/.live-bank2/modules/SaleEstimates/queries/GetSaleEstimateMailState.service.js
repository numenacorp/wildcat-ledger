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
exports.GetSaleEstimateMailStateService = void 0;
const common_1 = require("@nestjs/common");
const SaleEstimate_1 = require("../models/SaleEstimate");
const SendSaleEstimateMail_1 = require("../commands/SendSaleEstimateMail");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const GetSaleEstimateMailState_transformer_1 = require("./GetSaleEstimateMailState.transformer");
let GetSaleEstimateMailStateService = class GetSaleEstimateMailStateService {
    constructor(estimateMail, transformer, saleEstimateModel) {
        this.estimateMail = estimateMail;
        this.transformer = transformer;
        this.saleEstimateModel = saleEstimateModel;
    }
    async getEstimateMailState(saleEstimateId) {
        const saleEstimate = await this.saleEstimateModel()
            .query()
            .findById(saleEstimateId)
            .withGraphFetched('customer')
            .withGraphFetched('entries.item')
            .withGraphFetched('pdfTemplate')
            .throwIfNotFound();
        const mailOptions = await this.estimateMail.getMailOptions(saleEstimateId);
        const transformed = await this.transformer.transform(saleEstimate, new GetSaleEstimateMailState_transformer_1.GetSaleEstimateMailStateTransformer(), {
            mailOptions,
        });
        return transformed;
    }
};
exports.GetSaleEstimateMailStateService = GetSaleEstimateMailStateService;
exports.GetSaleEstimateMailStateService = GetSaleEstimateMailStateService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(SaleEstimate_1.SaleEstimate.name)),
    __metadata("design:paramtypes", [SendSaleEstimateMail_1.SendSaleEstimateMail,
        TransformerInjectable_service_1.TransformerInjectable, Function])
], GetSaleEstimateMailStateService);
//# sourceMappingURL=GetSaleEstimateMailState.service.js.map