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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreatePaymentReceiveStripePayment = void 0;
const GetSaleInvoice_service_1 = require("../SaleInvoices/queries/GetSaleInvoice.service");
const CreatePaymentReceived_serivce_1 = require("../PaymentReceived/commands/CreatePaymentReceived.serivce");
const UnitOfWork_service_1 = require("../Tenancy/TenancyDB/UnitOfWork.service");
const common_1 = require("@nestjs/common");
const Account_repository_1 = require("../Accounts/repositories/Account.repository");
let CreatePaymentReceiveStripePayment = class CreatePaymentReceiveStripePayment {
    constructor(getSaleInvoiceService, createPaymentReceivedService, uow, accountRepository) {
        this.getSaleInvoiceService = getSaleInvoiceService;
        this.createPaymentReceivedService = createPaymentReceivedService;
        this.uow = uow;
        this.accountRepository = accountRepository;
    }
    async createPaymentReceived(saleInvoiceId, paidAmount) {
        return this.uow.withTransaction(async (trx) => {
            const stripeClearingAccount = await this.accountRepository.findOrCreateStripeClearing({}, trx);
            const invoice = await this.getSaleInvoiceService.getSaleInvoice(saleInvoiceId, trx);
            const paymentReceivedDTO = {
                customerId: invoice.customerId,
                paymentDate: new Date(),
                amount: paidAmount,
                exchangeRate: 1,
                referenceNo: '',
                statement: '',
                depositAccountId: stripeClearingAccount.id,
                branchId: invoice.branchId,
                entries: [{ invoiceId: saleInvoiceId, paymentAmount: paidAmount }],
            };
            await this.createPaymentReceivedService.createPaymentReceived(paymentReceivedDTO, trx);
        });
    }
};
exports.CreatePaymentReceiveStripePayment = CreatePaymentReceiveStripePayment;
exports.CreatePaymentReceiveStripePayment = CreatePaymentReceiveStripePayment = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [GetSaleInvoice_service_1.GetSaleInvoice,
        CreatePaymentReceived_serivce_1.CreatePaymentReceivedService,
        UnitOfWork_service_1.UnitOfWork,
        Account_repository_1.AccountRepository])
], CreatePaymentReceiveStripePayment);
//# sourceMappingURL=CreatePaymentReceivedStripePayment.js.map