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
exports.ItemEventsTracker = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const EventTracker_service_1 = require("../EventTracker.service");
const events_1 = require("../../../common/events/events");
const event_tracker_1 = require("../event-tracker");
let ItemEventsTracker = class ItemEventsTracker {
    constructor(posthog) {
        this.posthog = posthog;
    }
    handleTrackItemCreatedEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.ITEM_EVENT_CREATED,
            properties: {},
        });
    }
    handleTrackEditedItemEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.ITEM_EVENT_EDITED,
            properties: {},
        });
    }
    handleTrackDeletedItemEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.ITEM_EVENT_DELETED,
            properties: {},
        });
    }
    handleTrackViewedItemEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.ITEM_EVENT_VIEWED,
            properties: {},
        });
    }
};
exports.ItemEventsTracker = ItemEventsTracker;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.item.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ItemEventsTracker.prototype, "handleTrackItemCreatedEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.item.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ItemEventsTracker.prototype, "handleTrackEditedItemEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.item.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ItemEventsTracker.prototype, "handleTrackDeletedItemEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.item.onViewed),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ItemEventsTracker.prototype, "handleTrackViewedItemEvent", null);
exports.ItemEventsTracker = ItemEventsTracker = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [EventTracker_service_1.EventTrackerService])
], ItemEventsTracker);
//# sourceMappingURL=ItemEventsTracker.js.map