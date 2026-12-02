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
exports.GetBillPaymentTransactionsService = void 0;
const common_1 = require("@nestjs/common");
const BillPaymentEntry_1 = require("../../BillPayments/models/BillPaymentEntry");
const BillPaymentTransactionTransformer_1 = require("../../BillPayments/queries/BillPaymentTransactionTransformer");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
let GetBillPaymentTransactionsService = class GetBillPaymentTransactionsService {
    constructor(billPaymentEntryModel, transformer) {
        this.billPaymentEntryModel = billPaymentEntryModel;
        this.transformer = transformer;
        this.getBillPaymentTransactions = async (billId) => {
            const billsEntries = await this.billPaymentEntryModel()
                .query()
                .where('billId', billId)
                .withGraphJoined('payment.paymentAccount')
                .withGraphJoined('bill')
                .orderBy('payment:paymentDate', 'ASC');
            return this.transformer.transform(billsEntries, new BillPaymentTransactionTransformer_1.BillPaymentTransactionTransformer());
        };
    }
};
exports.GetBillPaymentTransactionsService = GetBillPaymentTransactionsService;
exports.GetBillPaymentTransactionsService = GetBillPaymentTransactionsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(BillPaymentEntry_1.BillPaymentEntry.name)),
    __metadata("design:paramtypes", [Function, TransformerInjectable_service_1.TransformerInjectable])
], GetBillPaymentTransactionsService);
//# sourceMappingURL=GetBillPayments.js.map