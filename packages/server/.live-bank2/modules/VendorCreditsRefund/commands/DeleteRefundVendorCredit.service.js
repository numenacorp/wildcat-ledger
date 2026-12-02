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
exports.DeleteRefundVendorCreditService = void 0;
const common_1 = require("@nestjs/common");
const RefundVendorCredit_1 = require("../models/RefundVendorCredit");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
let DeleteRefundVendorCreditService = class DeleteRefundVendorCreditService {
    constructor(uow, eventPublisher, refundVendorCreditModel) {
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.refundVendorCreditModel = refundVendorCreditModel;
    }
    async deleteRefundVendorCreditRefund(refundCreditId) {
        const oldRefundCredit = await this.refundVendorCreditModel()
            .query()
            .findById(refundCreditId)
            .throwIfNotFound();
        await this.eventPublisher.emitAsync(events_1.events.vendorCredit.onRefundDelete, {
            refundCreditId,
            oldRefundCredit,
        });
        return this.uow.withTransaction(async (trx) => {
            const eventPayload = {
                trx,
                refundCreditId,
                oldRefundCredit,
            };
            await this.eventPublisher.emitAsync(events_1.events.vendorCredit.onRefundDeleting, eventPayload);
            await this.refundVendorCreditModel()
                .query(trx)
                .findById(refundCreditId)
                .delete();
            await this.eventPublisher.emitAsync(events_1.events.vendorCredit.onRefundDeleted, eventPayload);
        });
    }
};
exports.DeleteRefundVendorCreditService = DeleteRefundVendorCreditService;
exports.DeleteRefundVendorCreditService = DeleteRefundVendorCreditService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(RefundVendorCredit_1.RefundVendorCredit.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2, Function])
], DeleteRefundVendorCreditService);
//# sourceMappingURL=DeleteRefundVendorCredit.service.js.map