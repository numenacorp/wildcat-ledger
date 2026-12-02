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
exports.BankTransactionEventsTracker = void 0;
const event_tracker_1 = require("../event-tracker");
const common_1 = require("@nestjs/common");
const EventTracker_service_1 = require("../EventTracker.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
let BankTransactionEventsTracker = class BankTransactionEventsTracker {
    constructor(posthog) {
        this.posthog = posthog;
    }
    handleTrackBankTransactionMatchedEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.BANK_TRANSACTION_MATCHED,
            properties: {},
        });
    }
    handleTrackBankTransactionExcludedEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.BANK_TRANSACTION_EXCLUDED,
            properties: {},
        });
    }
    handleTrackBankTransactionCategorizedEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.BANK_TRANSACTION_CATEGORIZED,
            properties: {},
        });
    }
    handleTrackBankTransactionUncategorizedEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.BANK_TRANSACTION_UNCATEGORIZED,
            properties: {},
        });
    }
    handleTrackBankAccountDisconnectedEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.BANK_ACCOUNT_DISCONNECTED,
            properties: {},
        });
    }
};
exports.BankTransactionEventsTracker = BankTransactionEventsTracker;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bankMatch.onMatched),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], BankTransactionEventsTracker.prototype, "handleTrackBankTransactionMatchedEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bankTransactions.onExcluded),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], BankTransactionEventsTracker.prototype, "handleTrackBankTransactionExcludedEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.cashflow.onTransactionCategorized),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], BankTransactionEventsTracker.prototype, "handleTrackBankTransactionCategorizedEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.cashflow.onTransactionUncategorized),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], BankTransactionEventsTracker.prototype, "handleTrackBankTransactionUncategorizedEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bankAccount.onDisconnected),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], BankTransactionEventsTracker.prototype, "handleTrackBankAccountDisconnectedEvent", null);
exports.BankTransactionEventsTracker = BankTransactionEventsTracker = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [EventTracker_service_1.EventTrackerService])
], BankTransactionEventsTracker);
//# sourceMappingURL=BankTransactionEventsTracker.js.map