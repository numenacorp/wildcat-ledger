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
exports.ItemTransactionsService = void 0;
const common_1 = require("@nestjs/common");
const ItemInvoicesTransactions_transformer_1 = require("./ItemInvoicesTransactions.transformer");
const ItemEstimatesTransaction_transformer_1 = require("./ItemEstimatesTransaction.transformer");
const ItemBillsTransactions_transformer_1 = require("./ItemBillsTransactions.transformer");
const ItemReceiptsTransactions_transformer_1 = require("./ItemReceiptsTransactions.transformer");
const TransformerInjectable_service_1 = require("../Transformer/TransformerInjectable.service");
const ItemEntry_1 = require("../TransactionItemEntry/models/ItemEntry");
let ItemTransactionsService = class ItemTransactionsService {
    constructor(transformer, itemEntry) {
        this.transformer = transformer;
        this.itemEntry = itemEntry;
    }
    async getItemInvoicesTransactions(itemId) {
        const invoiceEntries = await this.itemEntry()
            .query()
            .where('itemId', itemId)
            .where('referenceType', 'SaleInvoice')
            .withGraphJoined('invoice.customer(selectCustomerColumns)')
            .orderBy('invoice:invoiceDate', 'ASC')
            .modifiers({
            selectCustomerColumns: (builder) => {
                builder.select('displayName', 'currencyCode', 'id');
            },
        });
        return this.transformer.transform(invoiceEntries, new ItemInvoicesTransactions_transformer_1.ItemInvoicesTransactionsTransformer());
    }
    async getItemBillTransactions(itemId) {
        const billEntries = await this.itemEntry()
            .query()
            .where('itemId', itemId)
            .where('referenceType', 'Bill')
            .withGraphJoined('bill.vendor(selectVendorColumns)')
            .orderBy('bill:billDate', 'ASC')
            .modifiers({
            selectVendorColumns: (builder) => {
                builder.select('displayName', 'currencyCode', 'id');
            },
        });
        return this.transformer.transform(billEntries, new ItemBillsTransactions_transformer_1.ItemBillTransactionTransformer());
    }
    async getItemEstimateTransactions(itemId) {
        const estimatesEntries = await this.itemEntry()
            .query()
            .where('itemId', itemId)
            .where('referenceType', 'SaleEstimate')
            .withGraphJoined('estimate.customer(selectCustomerColumns)')
            .orderBy('estimate:estimateDate', 'ASC')
            .modifiers({
            selectCustomerColumns: (builder) => {
                builder.select('displayName', 'currencyCode', 'id');
            },
        });
        return this.transformer.transform(estimatesEntries, new ItemEstimatesTransaction_transformer_1.ItemEstimateTransactionTransformer());
    }
    async getItemReceiptTransactions(itemId) {
        const receiptsEntries = await this.itemEntry()
            .query()
            .where('itemId', itemId)
            .where('referenceType', 'SaleReceipt')
            .withGraphJoined('receipt.customer(selectCustomerColumns)')
            .orderBy('receipt:receiptDate', 'ASC')
            .modifiers({
            selectCustomerColumns: (builder) => {
                builder.select('displayName', 'currencyCode', 'id');
            },
        });
        return this.transformer.transform(receiptsEntries, new ItemReceiptsTransactions_transformer_1.ItemReceiptTransactionTransformer());
    }
};
exports.ItemTransactionsService = ItemTransactionsService;
exports.ItemTransactionsService = ItemTransactionsService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(ItemEntry_1.ItemEntry.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable, Function])
], ItemTransactionsService);
//# sourceMappingURL=ItemTransactions.service.js.map