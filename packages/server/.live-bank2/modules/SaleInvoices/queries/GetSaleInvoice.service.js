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
exports.GetSaleInvoice = void 0;
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const SaleInvoice_1 = require("../models/SaleInvoice");
const SaleInvoice_transformer_1 = require("./SaleInvoice.transformer");
const CommandSaleInvoiceValidators_service_1 = require("../commands/CommandSaleInvoiceValidators.service");
const events_1 = require("../../../common/events/events");
let GetSaleInvoice = class GetSaleInvoice {
    constructor(transformer, validators, eventPublisher, saleInvoiceModel) {
        this.transformer = transformer;
        this.validators = validators;
        this.eventPublisher = eventPublisher;
        this.saleInvoiceModel = saleInvoiceModel;
    }
    async getSaleInvoice(saleInvoiceId, trx) {
        const saleInvoice = await this.saleInvoiceModel()
            .query(trx)
            .findById(saleInvoiceId)
            .withGraphFetched('entries.item')
            .withGraphFetched('entries.tax')
            .withGraphFetched('customer')
            .withGraphFetched('branch')
            .withGraphFetched('taxes.taxRate')
            .withGraphFetched('attachments')
            .withGraphFetched('paymentMethods');
        this.validators.validateInvoiceExistance(saleInvoice);
        const transformed = await this.transformer.transform(saleInvoice, new SaleInvoice_transformer_1.SaleInvoiceTransformer());
        const eventPayload = {
            saleInvoiceId,
        };
        await this.eventPublisher.emitAsync(events_1.events.saleInvoice.onViewed, eventPayload);
        return transformed;
    }
};
exports.GetSaleInvoice = GetSaleInvoice;
exports.GetSaleInvoice = GetSaleInvoice = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(SaleInvoice_1.SaleInvoice.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable,
        CommandSaleInvoiceValidators_service_1.CommandSaleInvoiceValidators,
        event_emitter_1.EventEmitter2, Function])
], GetSaleInvoice);
//# sourceMappingURL=GetSaleInvoice.service.js.map