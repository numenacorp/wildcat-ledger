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
exports.ApplyVendorCreditSyncInvoicedSubscriber = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const ApplyVendorCreditSyncInvoiced_service_1 = require("../command/ApplyVendorCreditSyncInvoiced.service");
let ApplyVendorCreditSyncInvoicedSubscriber = class ApplyVendorCreditSyncInvoicedSubscriber {
    constructor(syncCreditWithInvoiced) {
        this.syncCreditWithInvoiced = syncCreditWithInvoiced;
    }
    async incrementInvoicedAmountOnceCreditApplied({ vendorCredit, vendorCreditAppliedBills, trx, }) {
        const amount = (0, lodash_1.sumBy)(vendorCreditAppliedBills, 'amount');
        await this.syncCreditWithInvoiced.incrementVendorCreditInvoicedAmount(vendorCredit.id, amount, trx);
    }
    async decrementInvoicedAmountOnceCreditApplyDeleted({ oldCreditAppliedToBill, trx, }) {
        await this.syncCreditWithInvoiced.decrementVendorCreditInvoicedAmount(oldCreditAppliedToBill.vendorCreditId, oldCreditAppliedToBill.amount, trx);
    }
};
exports.ApplyVendorCreditSyncInvoicedSubscriber = ApplyVendorCreditSyncInvoicedSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.vendorCredit.onApplyToInvoicesCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ApplyVendorCreditSyncInvoicedSubscriber.prototype, "incrementInvoicedAmountOnceCreditApplied", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.vendorCredit.onApplyToInvoicesDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ApplyVendorCreditSyncInvoicedSubscriber.prototype, "decrementInvoicedAmountOnceCreditApplyDeleted", null);
exports.ApplyVendorCreditSyncInvoicedSubscriber = ApplyVendorCreditSyncInvoicedSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ApplyVendorCreditSyncInvoiced_service_1.ApplyVendorCreditSyncInvoicedService])
], ApplyVendorCreditSyncInvoicedSubscriber);
//# sourceMappingURL=ApplyVendorCreditSyncInvoicedSubscriber.js.map