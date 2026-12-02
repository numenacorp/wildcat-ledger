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
exports.GetSaleEstimate = void 0;
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const SaleEstimate_transformer_1 = require("./SaleEstimate.transformer");
const SaleEstimateValidators_service_1 = require("../commands/SaleEstimateValidators.service");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const SaleEstimate_1 = require("../models/SaleEstimate");
const events_1 = require("../../../common/events/events");
let GetSaleEstimate = class GetSaleEstimate {
    constructor(saleEstimateModel, transformer, validators, eventPublisher) {
        this.saleEstimateModel = saleEstimateModel;
        this.transformer = transformer;
        this.validators = validators;
        this.eventPublisher = eventPublisher;
    }
    async getEstimate(estimateId) {
        const estimate = await this.saleEstimateModel()
            .query()
            .findById(estimateId)
            .withGraphFetched('entries.item')
            .withGraphFetched('customer')
            .withGraphFetched('branch')
            .withGraphFetched('attachments');
        this.validators.validateEstimateExistance(estimate);
        const transformed = await this.transformer.transform(estimate, new SaleEstimate_transformer_1.SaleEstimateTransfromer());
        const eventPayload = { saleEstimateId: estimateId };
        await this.eventPublisher.emitAsync(events_1.events.saleEstimate.onViewed, eventPayload);
        return transformed;
    }
};
exports.GetSaleEstimate = GetSaleEstimate;
exports.GetSaleEstimate = GetSaleEstimate = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(SaleEstimate_1.SaleEstimate.name)),
    __metadata("design:paramtypes", [Function, TransformerInjectable_service_1.TransformerInjectable,
        SaleEstimateValidators_service_1.SaleEstimateValidators,
        event_emitter_1.EventEmitter2])
], GetSaleEstimate);
//# sourceMappingURL=GetSaleEstimate.service.js.map