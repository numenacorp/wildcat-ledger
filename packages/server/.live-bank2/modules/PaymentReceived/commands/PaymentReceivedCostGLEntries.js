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
exports.PaymentReceivedCostGLEntries = void 0;
const moment = require("moment");
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const InventoryCostLotTracker_1 = require("../../InventoryCost/models/InventoryCostLotTracker");
const LedgerStorage_service_1 = require("../../Ledger/LedgerStorage.service");
const Ledger_1 = require("../../Ledger/Ledger");
const PaymentReceived_1 = require("../models/PaymentReceived");
const PaymentReceivedCostCashGL_1 = require("./PaymentReceivedCostCashGL");
let PaymentReceivedCostGLEntries = class PaymentReceivedCostGLEntries {
    constructor(ledgerStorage, paymentReceivedModel, inventoryCostLotTracker) {
        this.ledgerStorage = ledgerStorage;
        this.paymentReceivedModel = paymentReceivedModel;
        this.inventoryCostLotTracker = inventoryCostLotTracker;
        this.getInvoicesItemCosts = async (invoicesIds, trx) => {
            if (invoicesIds.length === 0) {
                return {};
            }
            const inventoryCostLots = await this.inventoryCostLotTracker()
                .query(trx)
                .where('direction', 'OUT')
                .where('transaction_type', 'SaleInvoice')
                .whereIn('transaction_id', (0, lodash_1.uniq)(invoicesIds))
                .where('cost', '>', 0)
                .withGraphFetched('item')
                .withGraphFetched('itemEntry');
            return this.groupItemCostsByInvoice(this.getItemCostGroups(inventoryCostLots));
        };
        this.getCostLotGroupKey = (costLot) => {
            const costAccountId = costLot.costAccountId || costLot.item.costAccountId;
            return `${costLot.transactionId}:${costLot.itemId}:${costAccountId}`;
        };
        this.mergeCostLots = (costLots) => {
            const [firstCostLot] = costLots;
            const costAccountId = firstCostLot.costAccountId || firstCostLot.item.costAccountId;
            return {
                invoiceId: firstCostLot.transactionId,
                itemCost: {
                    itemId: firstCostLot.itemId,
                    cost: (0, lodash_1.sumBy)(costLots, 'cost'),
                    costAccountId,
                    inventoryAccountId: firstCostLot.item.inventoryAccountId,
                    description: firstCostLot.itemEntry?.description || null,
                },
            };
        };
        this.getItemCostGroups = (costLots) => {
            return (0, lodash_1.chain)(costLots)
                .filter((costLot) => Boolean(costLot.item))
                .groupBy(this.getCostLotGroupKey)
                .map(this.mergeCostLots)
                .value();
        };
        this.groupItemCostsByInvoice = (itemCostGroups) => {
            return (0, lodash_1.mapValues)((0, lodash_1.groupBy)(itemCostGroups, 'invoiceId'), (groups) => groups.map(({ itemCost }) => itemCost));
        };
        this.getPaymentCostLedger = async (paymentReceive, trx) => {
            const invoicesIds = (paymentReceive.entries || [])
                .map((entry) => entry.invoiceId)
                .filter((invoiceId) => !!invoiceId);
            if (invoicesIds.length === 0) {
                return new Ledger_1.Ledger([]);
            }
            const invoicesItemCosts = await this.getInvoicesItemCosts(invoicesIds, trx);
            return new PaymentReceivedCostCashGL_1.PaymentReceivedCostCashGL(paymentReceive)
                .setInvoicesItemCosts(invoicesItemCosts)
                .getLedger();
        };
        this.writePaymentsCostGLEntries = async (startingDate, trx) => {
            const payments = await this.paymentReceivedModel()
                .query(trx)
                .where('payment_date', '>=', moment(startingDate).format('YYYY-MM-DD'))
                .withGraphFetched('entries.invoice');
            const invoicesIds = (0, lodash_1.uniq)(payments.flatMap((payment) => (payment.entries || []).map((entry) => entry.invoiceId)));
            if (invoicesIds.length === 0) {
                return;
            }
            const invoicesItemCosts = await this.getInvoicesItemCosts(invoicesIds, trx);
            const entries = payments.flatMap((payment) => new PaymentReceivedCostCashGL_1.PaymentReceivedCostCashGL(payment)
                .setInvoicesItemCosts(invoicesItemCosts)
                .GLEntries());
            if (entries.length === 0) {
                return;
            }
            await this.ledgerStorage.commit(new Ledger_1.Ledger(entries), trx);
        };
    }
};
exports.PaymentReceivedCostGLEntries = PaymentReceivedCostGLEntries;
exports.PaymentReceivedCostGLEntries = PaymentReceivedCostGLEntries = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(PaymentReceived_1.PaymentReceived.name)),
    __param(2, (0, common_1.Inject)(InventoryCostLotTracker_1.InventoryCostLotTracker.name)),
    __metadata("design:paramtypes", [LedgerStorage_service_1.LedgerStorageService, Function, Function])
], PaymentReceivedCostGLEntries);
//# sourceMappingURL=PaymentReceivedCostGLEntries.js.map