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
exports.ConvertSaleEstimate = void 0;
const moment = require("moment");
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const SaleEstimate_1 = require("../models/SaleEstimate");
const events_1 = require("../../../common/events/events");
let ConvertSaleEstimate = class ConvertSaleEstimate {
    constructor(eventPublisher, saleEstimateModel) {
        this.eventPublisher = eventPublisher;
        this.saleEstimateModel = saleEstimateModel;
    }
    async convertEstimateToInvoice(estimateId, invoiceId, trx) {
        const _saleEstimate = await this.saleEstimateModel()
            .query()
            .findById(estimateId)
            .throwIfNotFound();
        await this.saleEstimateModel().query(trx).where('id', estimateId).patch({
            convertedToInvoiceId: invoiceId,
            convertedToInvoiceAt: moment().toMySqlDateTime(),
        });
        await this.eventPublisher.emitAsync(events_1.events.saleEstimate.onConvertedToInvoice, {});
    }
};
exports.ConvertSaleEstimate = ConvertSaleEstimate;
exports.ConvertSaleEstimate = ConvertSaleEstimate = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(SaleEstimate_1.SaleEstimate.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2, Function])
], ConvertSaleEstimate);
//# sourceMappingURL=ConvetSaleEstimate.service.js.map