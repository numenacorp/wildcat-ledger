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
exports.DeliverSaleEstimateService = void 0;
const moment = require("moment");
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const constants_1 = require("../constants");
const SaleEstimate_1 = require("../models/SaleEstimate");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const events_1 = require("../../../common/events/events");
const ServiceError_1 = require("../../Items/ServiceError");
let DeliverSaleEstimateService = class DeliverSaleEstimateService {
    constructor(saleEstimateModel, eventPublisher, uow) {
        this.saleEstimateModel = saleEstimateModel;
        this.eventPublisher = eventPublisher;
        this.uow = uow;
    }
    async deliverSaleEstimate(saleEstimateId) {
        return this.uow.withTransaction(async (trx) => {
            const oldSaleEstimate = await this.validate(saleEstimateId, trx);
            await this.eventPublisher.emitAsync(events_1.events.saleEstimate.onDelivering, {
                oldSaleEstimate,
                trx,
            });
            const saleEstimate = await this.saleEstimateModel()
                .query(trx)
                .patchAndFetchById(saleEstimateId, {
                deliveredAt: moment().toMySqlDateTime(),
            });
            await this.eventPublisher.emitAsync(events_1.events.saleEstimate.onDelivered, {
                saleEstimate,
                trx,
            });
        });
    }
    async validate(saleEstimateId, trx) {
        const oldSaleEstimate = await this.saleEstimateModel()
            .query(trx)
            .findById(saleEstimateId)
            .forUpdate()
            .throwIfNotFound();
        if (oldSaleEstimate.isDelivered) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.SALE_ESTIMATE_ALREADY_DELIVERED);
        }
        return oldSaleEstimate;
    }
};
exports.DeliverSaleEstimateService = DeliverSaleEstimateService;
exports.DeliverSaleEstimateService = DeliverSaleEstimateService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(SaleEstimate_1.SaleEstimate.name)),
    __metadata("design:paramtypes", [Function, event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork])
], DeliverSaleEstimateService);
//# sourceMappingURL=DeliverSaleEstimate.service.js.map