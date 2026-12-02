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
exports.GetInvoicePaymentsService = void 0;
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const InvoicePaymentTransaction_transformer_1 = require("./InvoicePaymentTransaction.transformer");
const common_1 = require("@nestjs/common");
const PaymentReceivedEntry_1 = require("../../PaymentReceived/models/PaymentReceivedEntry");
let GetInvoicePaymentsService = class GetInvoicePaymentsService {
    constructor(transformer, paymentReceivedEntryModel) {
        this.transformer = transformer;
        this.paymentReceivedEntryModel = paymentReceivedEntryModel;
        this.getInvoicePayments = async (invoiceId) => {
            const paymentsEntries = await this.paymentReceivedEntryModel()
                .query()
                .where('invoiceId', invoiceId)
                .withGraphJoined('payment.depositAccount')
                .withGraphJoined('invoice')
                .orderBy('payment:paymentDate', 'ASC');
            return this.transformer.transform(paymentsEntries, new InvoicePaymentTransaction_transformer_1.InvoicePaymentTransactionTransformer());
        };
    }
};
exports.GetInvoicePaymentsService = GetInvoicePaymentsService;
exports.GetInvoicePaymentsService = GetInvoicePaymentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(PaymentReceivedEntry_1.PaymentReceivedEntry.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable, Function])
], GetInvoicePaymentsService);
//# sourceMappingURL=GetInvoicePayments.service.js.map