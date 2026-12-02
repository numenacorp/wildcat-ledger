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
exports.DeleteBillPayment = void 0;
const common_1 = require("@nestjs/common");
const BillPayment_1 = require("../models/BillPayment");
const BillPaymentEntry_1 = require("../models/BillPaymentEntry");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
let DeleteBillPayment = class DeleteBillPayment {
    constructor(eventEmitter, uow, billPaymentModel, billPaymentEntryModel) {
        this.eventEmitter = eventEmitter;
        this.uow = uow;
        this.billPaymentModel = billPaymentModel;
        this.billPaymentEntryModel = billPaymentEntryModel;
    }
    async deleteBillPayment(billPaymentId, trx) {
        const oldBillPayment = await this.billPaymentModel()
            .query()
            .withGraphFetched('entries')
            .findById(billPaymentId)
            .throwIfNotFound();
        return this.uow.withTransaction(async (trx) => {
            await this.eventEmitter.emitAsync(events_1.events.billPayment.onDeleting, {
                oldBillPayment,
                trx,
            });
            await this.billPaymentEntryModel()
                .query(trx)
                .where('bill_payment_id', billPaymentId)
                .delete();
            await this.billPaymentModel()
                .query(trx)
                .where('id', billPaymentId)
                .delete();
            await this.eventEmitter.emitAsync(events_1.events.billPayment.onDeleted, {
                billPaymentId,
                oldBillPayment,
                trx,
            });
        }, trx);
    }
};
exports.DeleteBillPayment = DeleteBillPayment;
exports.DeleteBillPayment = DeleteBillPayment = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(BillPayment_1.BillPayment.name)),
    __param(3, (0, common_1.Inject)(BillPaymentEntry_1.BillPaymentEntry.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork, Function, Function])
], DeleteBillPayment);
//# sourceMappingURL=DeleteBillPayment.service.js.map