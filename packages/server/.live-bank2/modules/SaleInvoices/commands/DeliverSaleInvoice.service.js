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
exports.DeliverSaleInvoice = void 0;
const common_1 = require("@nestjs/common");
const moment = require("moment");
const CommandSaleInvoiceValidators_service_1 = require("./CommandSaleInvoiceValidators.service");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const constants_1 = require("../constants");
const SaleInvoice_1 = require("../models/SaleInvoice");
const ServiceError_1 = require("../../Items/ServiceError");
let DeliverSaleInvoice = class DeliverSaleInvoice {
    constructor(eventEmitter, uow, validators, saleInvoiceModel) {
        this.eventEmitter = eventEmitter;
        this.uow = uow;
        this.validators = validators;
        this.saleInvoiceModel = saleInvoiceModel;
    }
    async deliverSaleInvoice(saleInvoiceId) {
        return this.uow.withTransaction(async (trx) => {
            const oldSaleInvoice = await this.validate(saleInvoiceId, trx);
            await this.eventEmitter.emitAsync(events_1.events.saleInvoice.onDelivering, {
                oldSaleInvoice,
                trx,
            });
            const saleInvoice = await this.saleInvoiceModel()
                .query(trx)
                .patchAndFetchById(saleInvoiceId, {
                deliveredAt: moment().toMySqlDateTime(),
            })
                .withGraphFetched('entries');
            await this.eventEmitter.emitAsync(events_1.events.saleInvoice.onDelivered, {
                saleInvoiceId,
                saleInvoice,
                trx,
            });
        });
    }
    async validate(saleInvoiceId, trx) {
        const oldSaleInvoice = await this.saleInvoiceModel()
            .query(trx)
            .findById(saleInvoiceId)
            .forUpdate()
            .withGraphFetched('entries')
            .throwIfNotFound();
        if (oldSaleInvoice.isDelivered) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.SALE_INVOICE_ALREADY_DELIVERED);
        }
        return oldSaleInvoice;
    }
};
exports.DeliverSaleInvoice = DeliverSaleInvoice;
exports.DeliverSaleInvoice = DeliverSaleInvoice = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(SaleInvoice_1.SaleInvoice.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork,
        CommandSaleInvoiceValidators_service_1.CommandSaleInvoiceValidators, Function])
], DeliverSaleInvoice);
//# sourceMappingURL=DeliverSaleInvoice.service.js.map