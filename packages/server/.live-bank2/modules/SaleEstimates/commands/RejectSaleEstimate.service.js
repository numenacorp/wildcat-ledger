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
exports.RejectSaleEstimateService = void 0;
const common_1 = require("@nestjs/common");
const moment = require("moment");
const SaleEstimate_1 = require("../models/SaleEstimate");
const event_emitter_1 = require("@nestjs/event-emitter");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const ServiceError_1 = require("../../Items/ServiceError");
const constants_1 = require("../constants");
const events_1 = require("../../../common/events/events");
let RejectSaleEstimateService = class RejectSaleEstimateService {
    constructor(saleEstimateModel, eventPublisher, uow) {
        this.saleEstimateModel = saleEstimateModel;
        this.eventPublisher = eventPublisher;
        this.uow = uow;
    }
    async rejectSaleEstimate(saleEstimateId) {
        const saleEstimate = await this.saleEstimateModel()
            .query()
            .findById(saleEstimateId)
            .throwIfNotFound();
        if (!saleEstimate.isDelivered) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.SALE_ESTIMATE_NOT_DELIVERED);
        }
        if (saleEstimate.isRejected) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.SALE_ESTIMATE_ALREADY_REJECTED);
        }
        return this.uow.withTransaction(async (trx) => {
            await this.saleEstimateModel()
                .query(trx)
                .where('id', saleEstimateId)
                .patch({
                rejectedAt: moment().toMySqlDateTime(),
                approvedAt: null,
            });
            await this.eventPublisher.emitAsync(events_1.events.saleEstimate.onRejected, {});
        });
    }
};
exports.RejectSaleEstimateService = RejectSaleEstimateService;
exports.RejectSaleEstimateService = RejectSaleEstimateService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(SaleEstimate_1.SaleEstimate.name)),
    __metadata("design:paramtypes", [Function, event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork])
], RejectSaleEstimateService);
//# sourceMappingURL=RejectSaleEstimate.service.js.map