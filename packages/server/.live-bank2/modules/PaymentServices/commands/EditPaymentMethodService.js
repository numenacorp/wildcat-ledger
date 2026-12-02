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
exports.EditPaymentMethodService = void 0;
const PaymentIntegration_model_1 = require("../models/PaymentIntegration.model");
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const events_1 = require("../../../common/events/events");
let EditPaymentMethodService = class EditPaymentMethodService {
    constructor(uow, eventEmitter, paymentIntegrationModel) {
        this.uow = uow;
        this.eventEmitter = eventEmitter;
        this.paymentIntegrationModel = paymentIntegrationModel;
    }
    async editPaymentMethod(paymentIntegrationId, editPaymentMethodDTO) {
        const _paymentMethod = await this.paymentIntegrationModel()
            .query()
            .findById(paymentIntegrationId)
            .throwIfNotFound();
        return this.uow.withTransaction(async (trx) => {
            await this.eventEmitter.emitAsync(events_1.events.paymentMethod.onEditing, {
                paymentIntegrationId,
                editPaymentMethodDTO,
                trx,
            });
            await this.paymentIntegrationModel()
                .query(trx)
                .findById(paymentIntegrationId)
                .patch({
                ...editPaymentMethodDTO,
            });
            await this.eventEmitter.emitAsync(events_1.events.paymentMethod.onEdited, {
                paymentIntegrationId,
                editPaymentMethodDTO,
                trx,
            });
        });
    }
};
exports.EditPaymentMethodService = EditPaymentMethodService;
exports.EditPaymentMethodService = EditPaymentMethodService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(PaymentIntegration_model_1.PaymentIntegration.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2, Function])
], EditPaymentMethodService);
//# sourceMappingURL=EditPaymentMethodService.js.map