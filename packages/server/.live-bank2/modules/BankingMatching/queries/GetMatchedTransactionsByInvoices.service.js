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
exports.GetMatchedTransactionsByInvoices = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const GetMatchedTransactionInvoicesTransformer_1 = require("./GetMatchedTransactionInvoicesTransformer");
const GetMatchedTransactionsByType_1 = require("./GetMatchedTransactionsByType");
const CreatePaymentReceived_serivce_1 = require("../../PaymentReceived/commands/CreatePaymentReceived.serivce");
const SaleInvoice_1 = require("../../SaleInvoices/models/SaleInvoice");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const UncategorizedBankTransaction_1 = require("../../BankingTransactions/models/UncategorizedBankTransaction");
let GetMatchedTransactionsByInvoices = class GetMatchedTransactionsByInvoices extends GetMatchedTransactionsByType_1.GetMatchedTransactionsByType {
    constructor(transformer, createPaymentReceivedService, saleInvoiceModel, uncategorizedBankTransactionModel) {
        super();
        this.transformer = transformer;
        this.createPaymentReceivedService = createPaymentReceivedService;
        this.saleInvoiceModel = saleInvoiceModel;
        this.uncategorizedBankTransactionModel = uncategorizedBankTransactionModel;
    }
    async getMatchedTransactions(filter) {
        const invoices = await this.saleInvoiceModel()
            .query()
            .onBuild((q) => {
            q.withGraphJoined('matchedBankTransaction');
            q.whereNull('matchedBankTransaction.id');
            q.modify('unpaid');
            q.modify('published');
            if (filter.fromDate) {
                q.where('invoiceDate', '>=', filter.fromDate);
            }
            if (filter.toDate) {
                q.where('invoiceDate', '<=', filter.toDate);
            }
            q.orderBy('invoiceDate', 'DESC');
        });
        return this.transformer.transform(invoices, new GetMatchedTransactionInvoicesTransformer_1.GetMatchedTransactionInvoicesTransformer());
    }
    async getMatchedTransaction(transactionId) {
        const invoice = await this.saleInvoiceModel()
            .query()
            .findById(transactionId);
        return this.transformer.transform(invoice, new GetMatchedTransactionInvoicesTransformer_1.GetMatchedTransactionInvoicesTransformer());
    }
    async createMatchedTransaction(uncategorizedTransactionIds, matchTransactionDTO, trx) {
        await super.createMatchedTransaction(uncategorizedTransactionIds, matchTransactionDTO, trx);
        const uncategorizedTransactionId = (0, lodash_1.first)(uncategorizedTransactionIds);
        const uncategorizedTransaction = await this.uncategorizedBankTransactionModel()
            .query(trx)
            .findById(uncategorizedTransactionId)
            .throwIfNotFound();
        const invoice = await SaleInvoice_1.SaleInvoice.query(trx)
            .findById(matchTransactionDTO.referenceId)
            .throwIfNotFound();
        const createPaymentReceivedDTO = {
            customerId: invoice.customerId,
            paymentDate: uncategorizedTransaction.date,
            amount: invoice.dueAmount,
            depositAccountId: uncategorizedTransaction.accountId,
            entries: [
                {
                    index: 1,
                    invoiceId: invoice.id,
                    paymentAmount: invoice.dueAmount,
                },
            ],
            branchId: invoice.branchId,
        };
        const paymentReceived = await this.createPaymentReceivedService.createPaymentReceived(createPaymentReceivedDTO, trx);
        await super.createMatchedTransaction(uncategorizedTransactionIds, {
            referenceType: 'PaymentReceive',
            referenceId: paymentReceived.id,
        }, trx);
    }
};
exports.GetMatchedTransactionsByInvoices = GetMatchedTransactionsByInvoices;
exports.GetMatchedTransactionsByInvoices = GetMatchedTransactionsByInvoices = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(SaleInvoice_1.SaleInvoice.name)),
    __param(3, (0, common_1.Inject)(UncategorizedBankTransaction_1.UncategorizedBankTransaction.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable,
        CreatePaymentReceived_serivce_1.CreatePaymentReceivedService, Function, Function])
], GetMatchedTransactionsByInvoices);
//# sourceMappingURL=GetMatchedTransactionsByInvoices.service.js.map