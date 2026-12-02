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
exports.TransactionsLockingEventsTracker = void 0;
const event_tracker_1 = require("../event-tracker");
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const EventTracker_service_1 = require("../EventTracker.service");
const events_1 = require("../../../common/events/events");
let TransactionsLockingEventsTracker = class TransactionsLockingEventsTracker {
    constructor(posthog) {
        this.posthog = posthog;
    }
    handleSubscriptionResumedEvent() {
        this.posthog.trackEvent({
            event: event_tracker_1.SUBSCRIPTION_RESUMED,
            properties: {},
        });
    }
    handleSubscriptionCancelledEvent() {
        this.posthog.trackEvent({
            event: event_tracker_1.SUBSCRIPTION_CANCELLED,
            properties: {},
        });
    }
    handleSubscriptionPlanChangedEvent() {
        this.posthog.trackEvent({
            event: event_tracker_1.SUBSCRIPTION_PLAN_CHANGED,
            properties: {},
        });
    }
    handleSubscriptionPaymentFailedEvent() {
        this.posthog.trackEvent({
            event: event_tracker_1.SUBSCRIPTION_PAYMENT_FAILED,
            properties: {},
        });
    }
    handleSubscriptionPaymentSucceed() {
        this.posthog.trackEvent({
            event: event_tracker_1.SUBSCRIPTION_PAYMENT_SUCCEED,
            properties: {},
        });
    }
};
exports.TransactionsLockingEventsTracker = TransactionsLockingEventsTracker;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.subscription.onSubscriptionResumed),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], TransactionsLockingEventsTracker.prototype, "handleSubscriptionResumedEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.subscription.onSubscriptionCancelled),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], TransactionsLockingEventsTracker.prototype, "handleSubscriptionCancelledEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.subscription.onSubscriptionPlanChanged),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], TransactionsLockingEventsTracker.prototype, "handleSubscriptionPlanChangedEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.subscription.onSubscriptionPaymentFailed),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], TransactionsLockingEventsTracker.prototype, "handleSubscriptionPaymentFailedEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.subscription.onSubscriptionPaymentSucceed),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], TransactionsLockingEventsTracker.prototype, "handleSubscriptionPaymentSucceed", null);
exports.TransactionsLockingEventsTracker = TransactionsLockingEventsTracker = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [EventTracker_service_1.EventTrackerService])
], TransactionsLockingEventsTracker);
//# sourceMappingURL=TransactionsLockingEventsTracker.js.map