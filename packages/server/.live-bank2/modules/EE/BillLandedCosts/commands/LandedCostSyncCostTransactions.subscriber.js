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
exports.LandedCostSyncCostTransactionsSubscriber = void 0;
const common_1 = require("@nestjs/common");
const BillLandedCosts_events_1 = require("../BillLandedCosts.events");
const LandedCostSyncCostTransactions_service_1 = require("./LandedCostSyncCostTransactions.service");
const event_emitter_1 = require("@nestjs/event-emitter");
let LandedCostSyncCostTransactionsSubscriber = class LandedCostSyncCostTransactionsSubscriber {
    constructor(landedCostSyncCostTransaction) {
        this.landedCostSyncCostTransaction = landedCostSyncCostTransaction;
    }
    async incrementCostTransactionsOnceCreated({ billLandedCost, trx, }) {
        await this.landedCostSyncCostTransaction.incrementLandedCostAmount(billLandedCost.fromTransactionType, billLandedCost.fromTransactionId, billLandedCost.fromTransactionEntryId, billLandedCost.amount, trx);
    }
    async decrementCostTransactionsOnceDeleted({ oldBillLandedCost, trx, }) {
        await this.landedCostSyncCostTransaction.revertLandedCostAmount(oldBillLandedCost.fromTransactionType, oldBillLandedCost.fromTransactionId, oldBillLandedCost.fromTransactionEntryId, oldBillLandedCost.amount, trx);
    }
};
exports.LandedCostSyncCostTransactionsSubscriber = LandedCostSyncCostTransactionsSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(BillLandedCosts_events_1.billLandedCostEvents.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], LandedCostSyncCostTransactionsSubscriber.prototype, "incrementCostTransactionsOnceCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(BillLandedCosts_events_1.billLandedCostEvents.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], LandedCostSyncCostTransactionsSubscriber.prototype, "decrementCostTransactionsOnceDeleted", null);
exports.LandedCostSyncCostTransactionsSubscriber = LandedCostSyncCostTransactionsSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [LandedCostSyncCostTransactions_service_1.LandedCostSyncCostTransactions])
], LandedCostSyncCostTransactionsSubscriber);
//# sourceMappingURL=LandedCostSyncCostTransactions.subscriber.js.map