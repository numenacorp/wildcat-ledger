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
exports.DeletePaymentReceivedService = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const events_1 = require("../../../common/events/events");
const PaymentReceived_1 = require("../models/PaymentReceived");
const PaymentReceivedEntry_1 = require("../models/PaymentReceivedEntry");
let DeletePaymentReceivedService = class DeletePaymentReceivedService {
    constructor(eventPublisher, uow, paymentReceiveModel, paymentReceiveEntryModel) {
        this.eventPublisher = eventPublisher;
        this.uow = uow;
        this.paymentReceiveModel = paymentReceiveModel;
        this.paymentReceiveEntryModel = paymentReceiveEntryModel;
    }
    async deletePaymentReceive(paymentReceiveId, trx) {
        const oldPaymentReceive = await this.paymentReceiveModel()
            .query()
            .withGraphFetched('entries')
            .findById(paymentReceiveId)
            .throwIfNotFound();
        return this.uow.withTransaction(async (trx) => {
            await this.eventPublisher.emitAsync(events_1.events.paymentReceive.onDeleting, {
                oldPaymentReceive,
                trx,
            });
            await this.paymentReceiveEntryModel()
                .query(trx)
                .where('payment_receive_id', paymentReceiveId)
                .delete();
            await this.paymentReceiveModel()
                .query(trx)
                .findById(paymentReceiveId)
                .delete();
            await this.eventPublisher.emitAsync(events_1.events.paymentReceive.onDeleted, {
                paymentReceiveId,
                oldPaymentReceive,
                trx,
            });
        }, trx);
    }
};
exports.DeletePaymentReceivedService = DeletePaymentReceivedService;
exports.DeletePaymentReceivedService = DeletePaymentReceivedService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(PaymentReceived_1.PaymentReceived.name)),
    __param(3, (0, common_1.Inject)(PaymentReceivedEntry_1.PaymentReceivedEntry.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork, Function, Function])
], DeletePaymentReceivedService);
//# sourceMappingURL=DeletePaymentReceived.service.js.map