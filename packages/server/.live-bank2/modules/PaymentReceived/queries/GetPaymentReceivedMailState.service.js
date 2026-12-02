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
exports.GetPaymentReceivedMailState = void 0;
const common_1 = require("@nestjs/common");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const GetPaymentReceivedMailState_transformer_1 = require("./GetPaymentReceivedMailState.transformer");
const PaymentReceivedMailNotification_1 = require("../commands/PaymentReceivedMailNotification");
const PaymentReceived_1 = require("../models/PaymentReceived");
let GetPaymentReceivedMailState = class GetPaymentReceivedMailState {
    constructor(paymentReceivedMail, transformer, paymentReceivedModel) {
        this.paymentReceivedMail = paymentReceivedMail;
        this.transformer = transformer;
        this.paymentReceivedModel = paymentReceivedModel;
        this.getMailOptions = async (paymentId) => {
            const paymentReceive = await this.paymentReceivedModel()
                .query()
                .findById(paymentId)
                .withGraphFetched('customer')
                .withGraphFetched('entries.invoice')
                .withGraphFetched('pdfTemplate')
                .throwIfNotFound();
            const mailOptions = await this.paymentReceivedMail.getMailOptions(paymentId);
            const transformed = await this.transformer.transform(paymentReceive, new GetPaymentReceivedMailState_transformer_1.GetPaymentReceivedMailStateTransformer(), {
                mailOptions,
            });
            return transformed;
        };
    }
};
exports.GetPaymentReceivedMailState = GetPaymentReceivedMailState;
exports.GetPaymentReceivedMailState = GetPaymentReceivedMailState = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(PaymentReceived_1.PaymentReceived.name)),
    __metadata("design:paramtypes", [PaymentReceivedMailNotification_1.SendPaymentReceiveMailNotification,
        TransformerInjectable_service_1.TransformerInjectable, Function])
], GetPaymentReceivedMailState);
//# sourceMappingURL=GetPaymentReceivedMailState.service.js.map