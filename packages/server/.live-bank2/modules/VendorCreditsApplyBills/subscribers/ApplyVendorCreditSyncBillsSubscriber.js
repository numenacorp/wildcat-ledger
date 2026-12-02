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
exports.ApplyVendorCreditSyncBillsSubscriber = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const ApplyVendorCreditSyncBills_service_1 = require("../command/ApplyVendorCreditSyncBills.service");
let ApplyVendorCreditSyncBillsSubscriber = class ApplyVendorCreditSyncBillsSubscriber {
    constructor(syncBillsWithVendorCredit) {
        this.syncBillsWithVendorCredit = syncBillsWithVendorCredit;
    }
    async incrementAppliedBillsOnceCreditCreated({ vendorCreditAppliedBills, trx, }) {
        await this.syncBillsWithVendorCredit.incrementBillsCreditedAmount(vendorCreditAppliedBills, trx);
    }
    async decrementAppliedBillsOnceCreditDeleted({ oldCreditAppliedToBill, trx, }) {
        await this.syncBillsWithVendorCredit.decrementBillCreditedAmount(oldCreditAppliedToBill, trx);
    }
};
exports.ApplyVendorCreditSyncBillsSubscriber = ApplyVendorCreditSyncBillsSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.vendorCredit.onApplyToInvoicesCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ApplyVendorCreditSyncBillsSubscriber.prototype, "incrementAppliedBillsOnceCreditCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.vendorCredit.onApplyToInvoicesDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ApplyVendorCreditSyncBillsSubscriber.prototype, "decrementAppliedBillsOnceCreditDeleted", null);
exports.ApplyVendorCreditSyncBillsSubscriber = ApplyVendorCreditSyncBillsSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ApplyVendorCreditSyncBills_service_1.ApplyVendorCreditSyncBillsService])
], ApplyVendorCreditSyncBillsSubscriber);
//# sourceMappingURL=ApplyVendorCreditSyncBillsSubscriber.js.map