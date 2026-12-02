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
exports.GetPaymentReceivedService = void 0;
const common_1 = require("@nestjs/common");
const constants_1 = require("../constants");
const PaymentReceivedTransformer_1 = require("./PaymentReceivedTransformer");
const PaymentReceived_1 = require("../models/PaymentReceived");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const ServiceError_1 = require("../../Items/ServiceError");
let GetPaymentReceivedService = class GetPaymentReceivedService {
    constructor(transformer, paymentReceiveModel) {
        this.transformer = transformer;
        this.paymentReceiveModel = paymentReceiveModel;
    }
    async getPaymentReceive(paymentReceiveId) {
        const paymentReceive = await this.paymentReceiveModel()
            .query()
            .withGraphFetched('customer')
            .withGraphFetched('depositAccount')
            .withGraphFetched('entries.invoice')
            .withGraphFetched('transactions')
            .withGraphFetched('branch')
            .withGraphFetched('attachments')
            .findById(paymentReceiveId);
        if (!paymentReceive) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.PAYMENT_RECEIVE_NOT_EXISTS);
        }
        return this.transformer.transform(paymentReceive, new PaymentReceivedTransformer_1.PaymentReceiveTransfromer());
    }
};
exports.GetPaymentReceivedService = GetPaymentReceivedService;
exports.GetPaymentReceivedService = GetPaymentReceivedService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(PaymentReceived_1.PaymentReceived.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable, Function])
], GetPaymentReceivedService);
//# sourceMappingURL=GetPaymentReceived.service.js.map