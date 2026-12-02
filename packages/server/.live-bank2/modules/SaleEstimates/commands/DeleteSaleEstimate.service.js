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
exports.DeleteSaleEstimate = void 0;
const common_1 = require("@nestjs/common");
const constants_1 = require("../constants");
const SaleEstimate_1 = require("../models/SaleEstimate");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const ServiceError_1 = require("../../Items/ServiceError");
const ItemEntry_1 = require("../../TransactionItemEntry/models/ItemEntry");
let DeleteSaleEstimate = class DeleteSaleEstimate {
    constructor(saleEstimateModel, itemEntryModel, eventPublisher, uow) {
        this.saleEstimateModel = saleEstimateModel;
        this.itemEntryModel = itemEntryModel;
        this.eventPublisher = eventPublisher;
        this.uow = uow;
    }
    async deleteEstimate(estimateId, trx) {
        const oldSaleEstimate = await this.saleEstimateModel()
            .query(trx)
            .findById(estimateId)
            .throwIfNotFound();
        if (oldSaleEstimate.convertedToInvoiceId) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.SALE_ESTIMATE_CONVERTED_TO_INVOICE);
        }
        return this.uow.withTransaction(async (trx) => {
            await this.eventPublisher.emitAsync(events_1.events.saleEstimate.onDeleting, {
                trx,
                oldSaleEstimate,
            });
            await this.itemEntryModel()
                .query(trx)
                .where('reference_id', estimateId)
                .where('reference_type', 'SaleEstimate')
                .delete();
            await this.saleEstimateModel()
                .query(trx)
                .where('id', estimateId)
                .delete();
            await this.eventPublisher.emitAsync(events_1.events.saleEstimate.onDeleted, {
                saleEstimateId: estimateId,
                oldSaleEstimate,
                trx,
            });
        }, trx);
    }
};
exports.DeleteSaleEstimate = DeleteSaleEstimate;
exports.DeleteSaleEstimate = DeleteSaleEstimate = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(SaleEstimate_1.SaleEstimate.name)),
    __param(1, (0, common_1.Inject)(ItemEntry_1.ItemEntry.name)),
    __metadata("design:paramtypes", [Function, Function, event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork])
], DeleteSaleEstimate);
//# sourceMappingURL=DeleteSaleEstimate.service.js.map