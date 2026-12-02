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
exports.GetPaymentServicesSpecificInvoice = void 0;
const common_1 = require("@nestjs/common");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const GetPaymentServicesSpecificInvoiceTransformer_1 = require("./GetPaymentServicesSpecificInvoiceTransformer");
const PaymentIntegration_model_1 = require("../models/PaymentIntegration.model");
let GetPaymentServicesSpecificInvoice = class GetPaymentServicesSpecificInvoice {
    constructor(transform, paymentIntegrationModel) {
        this.transform = transform;
        this.paymentIntegrationModel = paymentIntegrationModel;
    }
    async getPaymentServicesInvoice() {
        const paymentGateways = await this.paymentIntegrationModel()
            .query()
            .modify('fullEnabled')
            .orderBy('name', 'ASC');
        return this.transform.transform(paymentGateways, new GetPaymentServicesSpecificInvoiceTransformer_1.GetPaymentServicesSpecificInvoiceTransformer());
    }
};
exports.GetPaymentServicesSpecificInvoice = GetPaymentServicesSpecificInvoice;
exports.GetPaymentServicesSpecificInvoice = GetPaymentServicesSpecificInvoice = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(PaymentIntegration_model_1.PaymentIntegration.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable, Function])
], GetPaymentServicesSpecificInvoice);
//# sourceMappingURL=GetPaymentServicesSpecificInvoice.js.map