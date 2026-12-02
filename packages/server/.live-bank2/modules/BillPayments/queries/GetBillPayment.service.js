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
exports.GetBillPayment = void 0;
const common_1 = require("@nestjs/common");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const BillPayment_1 = require("../models/BillPayment");
const BillPaymentTransformer_1 = require("./BillPaymentTransformer");
let GetBillPayment = class GetBillPayment {
    constructor(transformer, billPaymentModel) {
        this.transformer = transformer;
        this.billPaymentModel = billPaymentModel;
    }
    async getBillPayment(billPyamentId) {
        const billPayment = await this.billPaymentModel()
            .query()
            .withGraphFetched('entries.bill')
            .withGraphFetched('vendor')
            .withGraphFetched('paymentAccount')
            .withGraphFetched('transactions')
            .withGraphFetched('branch')
            .withGraphFetched('attachments')
            .findById(billPyamentId)
            .throwIfNotFound();
        return this.transformer.transform(billPayment, new BillPaymentTransformer_1.BillPaymentTransformer());
    }
};
exports.GetBillPayment = GetBillPayment;
exports.GetBillPayment = GetBillPayment = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(BillPayment_1.BillPayment.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable, Function])
], GetBillPayment);
//# sourceMappingURL=GetBillPayment.service.js.map