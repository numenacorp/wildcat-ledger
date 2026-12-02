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
exports.GetMatchedTransactionsByBills = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const GetMatchedTransactionBillsTransformer_1 = require("./GetMatchedTransactionBillsTransformer");
const GetMatchedTransactionsByType_1 = require("./GetMatchedTransactionsByType");
const CreateBillPayment_service_1 = require("../../BillPayments/commands/CreateBillPayment.service");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const Bill_1 = require("../../Bills/models/Bill");
const UncategorizedBankTransaction_1 = require("../../BankingTransactions/models/UncategorizedBankTransaction");
let GetMatchedTransactionsByBills = class GetMatchedTransactionsByBills extends GetMatchedTransactionsByType_1.GetMatchedTransactionsByType {
    constructor(createPaymentMadeService, transformer, billModel, uncategorizedBankTransactionModel) {
        super();
        this.createPaymentMadeService = createPaymentMadeService;
        this.transformer = transformer;
        this.billModel = billModel;
        this.uncategorizedBankTransactionModel = uncategorizedBankTransactionModel;
    }
    async getMatchedTransactions(filter) {
        const bills = await this.billModel()
            .query()
            .onBuild((q) => {
            q.withGraphJoined('matchedBankTransaction');
            q.whereNull('matchedBankTransaction.id');
            q.modify('published');
            if (filter.fromDate) {
                q.where('billDate', '>=', filter.fromDate);
            }
            if (filter.toDate) {
                q.where('billDate', '<=', filter.toDate);
            }
            q.orderBy('billDate', 'DESC');
        });
        return this.transformer.transform(bills, new GetMatchedTransactionBillsTransformer_1.GetMatchedTransactionBillsTransformer());
    }
    async getMatchedTransaction(transactionId) {
        const bill = await this.billModel()
            .query()
            .findById(transactionId)
            .throwIfNotFound();
        return this.transformer.transform(bill, new GetMatchedTransactionBillsTransformer_1.GetMatchedTransactionBillsTransformer());
    }
    async createMatchedTransaction(uncategorizedTransactionIds, matchTransactionDTO, trx) {
        await super.createMatchedTransaction(uncategorizedTransactionIds, matchTransactionDTO, trx);
        const uncategorizedTransactionId = (0, lodash_1.first)(uncategorizedTransactionIds);
        const uncategorizedTransaction = await this.uncategorizedBankTransactionModel()
            .query(trx)
            .findById(uncategorizedTransactionId)
            .throwIfNotFound();
        const bill = await this.billModel()
            .query(trx)
            .findById(matchTransactionDTO.referenceId)
            .throwIfNotFound();
        const createPaymentMadeDTO = {
            vendorId: bill.vendorId,
            paymentAccountId: uncategorizedTransaction.accountId,
            paymentDate: uncategorizedTransaction.date,
            exchangeRate: 1,
            entries: [
                {
                    paymentAmount: bill.dueAmount,
                    billId: bill.id,
                },
            ],
            branchId: bill.branchId,
        };
        const billPayment = await this.createPaymentMadeService.createBillPayment(createPaymentMadeDTO, trx);
        await super.createMatchedTransaction(uncategorizedTransactionIds, {
            referenceType: 'BillPayment',
            referenceId: billPayment.id,
        }, trx);
    }
};
exports.GetMatchedTransactionsByBills = GetMatchedTransactionsByBills;
exports.GetMatchedTransactionsByBills = GetMatchedTransactionsByBills = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(Bill_1.Bill.name)),
    __param(3, (0, common_1.Inject)(UncategorizedBankTransaction_1.UncategorizedBankTransaction.name)),
    __metadata("design:paramtypes", [CreateBillPayment_service_1.CreateBillPaymentService,
        TransformerInjectable_service_1.TransformerInjectable, Function, Function])
], GetMatchedTransactionsByBills);
//# sourceMappingURL=GetMatchedTransactionsByBills.service.js.map