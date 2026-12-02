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
exports.ReportsEventsTracker = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const event_tracker_1 = require("../event-tracker");
const events_1 = require("../../../common/events/events");
const EventTracker_service_1 = require("../EventTracker.service");
let ReportsEventsTracker = class ReportsEventsTracker {
    constructor(posthog) {
        this.posthog = posthog;
    }
    handleTrackBalanceSheetViewedEvent() {
        this.posthog.trackEvent({
            event: event_tracker_1.BALANCE_SHEET_VIEWED,
            properties: {},
        });
    }
    handleTrackTrialBalanceSheetViewedEvent() {
        this.posthog.trackEvent({
            event: event_tracker_1.TRIAL_BALANCE_SHEET_VIEWED,
            properties: {},
        });
    }
    handleTrackProfitLossSheetViewedEvent() {
        this.posthog.trackEvent({
            event: event_tracker_1.PROFIT_LOSS_SHEET_VIEWED,
            properties: {},
        });
    }
    handleTrackCashflowStatementViewedEvent() {
        this.posthog.trackEvent({
            event: event_tracker_1.CASHFLOW_STATEMENT_VIEWED,
            properties: {},
        });
    }
    handleTrackGeneralLedgerViewedEvent() {
        this.posthog.trackEvent({
            event: event_tracker_1.GENERAL_LEDGER_VIEWED,
            properties: {},
        });
    }
    handleTrackJournalViewedEvent() {
        this.posthog.trackEvent({
            event: event_tracker_1.JOURNAL_VIEWED,
            properties: {},
        });
    }
    handleTrackReceivableAgingViewedEvent() {
        this.posthog.trackEvent({
            event: event_tracker_1.RECEIVABLE_AGING_VIEWED,
            properties: {},
        });
    }
    handleTrackPayableAgingViewedEvent() {
        this.posthog.trackEvent({
            event: event_tracker_1.PAYABLE_AGING_VIEWED,
            properties: {},
        });
    }
    handleTrackCustomerBalanceSummaryViewedEvent() {
        this.posthog.trackEvent({
            event: event_tracker_1.CUSTOMER_BALANCE_SUMMARY_VIEWED,
            properties: {},
        });
    }
    handleTrackVendorBalanceSummaryViewedEvent() {
        this.posthog.trackEvent({
            event: event_tracker_1.VENDOR_BALANCE_SUMMARY_VIEWED,
            properties: {},
        });
    }
    handleTrackInventoryValuationViewedEvent() {
        this.posthog.trackEvent({
            event: event_tracker_1.INVENTORY_VALUATION_VIEWED,
            properties: {},
        });
    }
    handleTrackCustomerTransactionsViewedEvent() {
        this.posthog.trackEvent({
            event: event_tracker_1.CUSTOMER_TRANSACTIONS_VIEWED,
            properties: {},
        });
    }
    handleTrackVendorTransactionsViewedEvent() {
        this.posthog.trackEvent({
            event: event_tracker_1.VENDOR_TRANSACTIONS_VIEWED,
            properties: {},
        });
    }
    handleTrackSalesByItemViewedEvent() {
        this.posthog.trackEvent({
            event: event_tracker_1.SALES_BY_ITEM_VIEWED,
            properties: {},
        });
    }
    handleTrackPurchasesByItemViewedEvent() {
        this.posthog.trackEvent({
            event: event_tracker_1.PURCHASES_BY_ITEM_VIEWED,
            properties: {},
        });
    }
};
exports.ReportsEventsTracker = ReportsEventsTracker;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.reports.onBalanceSheetViewed),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ReportsEventsTracker.prototype, "handleTrackBalanceSheetViewedEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.reports.onTrialBalanceSheetView),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ReportsEventsTracker.prototype, "handleTrackTrialBalanceSheetViewedEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.reports.onProfitLossSheetViewed),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ReportsEventsTracker.prototype, "handleTrackProfitLossSheetViewedEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.reports.onCashflowStatementViewed),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ReportsEventsTracker.prototype, "handleTrackCashflowStatementViewedEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.reports.onGeneralLedgerViewed),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ReportsEventsTracker.prototype, "handleTrackGeneralLedgerViewedEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.reports.onJournalViewed),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ReportsEventsTracker.prototype, "handleTrackJournalViewedEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.reports.onReceivableAgingViewed),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ReportsEventsTracker.prototype, "handleTrackReceivableAgingViewedEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.reports.onPayableAgingViewed),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ReportsEventsTracker.prototype, "handleTrackPayableAgingViewedEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.reports.onCustomerBalanceSummaryViewed),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ReportsEventsTracker.prototype, "handleTrackCustomerBalanceSummaryViewedEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.reports.onVendorBalanceSummaryViewed),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ReportsEventsTracker.prototype, "handleTrackVendorBalanceSummaryViewedEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.reports.onInventoryValuationViewed),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ReportsEventsTracker.prototype, "handleTrackInventoryValuationViewedEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.reports.onCustomerTransactionsViewed),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ReportsEventsTracker.prototype, "handleTrackCustomerTransactionsViewedEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.reports.onVendorTransactionsViewed),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ReportsEventsTracker.prototype, "handleTrackVendorTransactionsViewedEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.reports.onSalesByItemViewed),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ReportsEventsTracker.prototype, "handleTrackSalesByItemViewedEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.reports.onPurchasesByItemViewed),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ReportsEventsTracker.prototype, "handleTrackPurchasesByItemViewedEvent", null);
exports.ReportsEventsTracker = ReportsEventsTracker = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [EventTracker_service_1.EventTrackerService])
], ReportsEventsTracker);
//# sourceMappingURL=ReportsEventsTracker.js.map