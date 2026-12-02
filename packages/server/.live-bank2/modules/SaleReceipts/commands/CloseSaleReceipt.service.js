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
exports.CloseSaleReceipt = void 0;
const common_1 = require("@nestjs/common");
const moment = require("moment");
const SaleReceiptValidators_service_1 = require("./SaleReceiptValidators.service");
const SaleReceipt_1 = require("../models/SaleReceipt");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
let CloseSaleReceipt = class CloseSaleReceipt {
    constructor(eventEmitter, uow, validators, saleReceiptModel) {
        this.eventEmitter = eventEmitter;
        this.uow = uow;
        this.validators = validators;
        this.saleReceiptModel = saleReceiptModel;
    }
    async closeSaleReceipt(saleReceiptId) {
        const oldSaleReceipt = await this.saleReceiptModel()
            .query()
            .findById(saleReceiptId)
            .withGraphFetched('entries')
            .throwIfNotFound();
        this.validators.validateReceiptNotClosed(oldSaleReceipt);
        return this.uow.withTransaction(async (trx) => {
            await this.eventEmitter.emitAsync(events_1.events.saleReceipt.onClosing, {
                oldSaleReceipt,
                trx,
            });
            const saleReceipt = await this.saleReceiptModel()
                .query(trx)
                .patchAndFetchById(saleReceiptId, {
                closedAt: moment().toMySqlDateTime(),
            })
                .withGraphFetched('entries');
            await this.eventEmitter.emitAsync(events_1.events.saleReceipt.onClosed, {
                saleReceiptId,
                saleReceipt,
                trx,
            });
        });
    }
};
exports.CloseSaleReceipt = CloseSaleReceipt;
exports.CloseSaleReceipt = CloseSaleReceipt = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(SaleReceipt_1.SaleReceipt.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork,
        SaleReceiptValidators_service_1.SaleReceiptValidators, Function])
], CloseSaleReceipt);
//# sourceMappingURL=CloseSaleReceipt.service.js.map