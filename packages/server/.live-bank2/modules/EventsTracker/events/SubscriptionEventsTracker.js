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
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const EventTracker_service_1 = require("../EventTracker.service");
const event_tracker_1 = require("../event-tracker");
const events_1 = require("../../../common/events/events");
let TransactionsLockingEventsTracker = class TransactionsLockingEventsTracker {
    constructor(posthog) {
        this.posthog = posthog;
    }
    handleTransactionsLockingLockedEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.TRANSACTIONS_LOCKING_LOCKED,
            properties: {},
        });
    }
    handleTransactionsLockingCancelledEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.TRANSACTIONS_LOCKING_LOCKING_CANCELLED,
            properties: {},
        });
    }
    handleTransactionsLockingPartiallyUnlockedEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.TRANSACTIONS_LOCKING_PARTIALLY_UNLOCKED,
            properties: {},
        });
    }
    handleTransactionsLockingPartiallyUnlockCancelledEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.TRANSACTIONS_LOCKING_PARTIALLY_UNLOCK_CANCELLED,
            properties: {},
        });
    }
};
exports.TransactionsLockingEventsTracker = TransactionsLockingEventsTracker;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.transactionsLocking.locked),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], TransactionsLockingEventsTracker.prototype, "handleTransactionsLockingLockedEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.transactionsLocking.lockCanceled),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], TransactionsLockingEventsTracker.prototype, "handleTransactionsLockingCancelledEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.transactionsLocking.partialUnlocked),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], TransactionsLockingEventsTracker.prototype, "handleTransactionsLockingPartiallyUnlockedEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.transactionsLocking.partialUnlockCanceled),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], TransactionsLockingEventsTracker.prototype, "handleTransactionsLockingPartiallyUnlockCancelledEvent", null);
exports.TransactionsLockingEventsTracker = TransactionsLockingEventsTracker = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [EventTracker_service_1.EventTrackerService])
], TransactionsLockingEventsTracker);
//# sourceMappingURL=SubscriptionEventsTracker.js.map