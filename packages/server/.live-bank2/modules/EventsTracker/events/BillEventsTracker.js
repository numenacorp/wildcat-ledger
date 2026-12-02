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
exports.BillEventsTracker = void 0;
const common_1 = require("@nestjs/common");
const EventTracker_service_1 = require("../EventTracker.service");
const event_tracker_1 = require("../event-tracker");
const events_1 = require("../../../common/events/events");
const event_emitter_1 = require("@nestjs/event-emitter");
let BillEventsTracker = class BillEventsTracker {
    constructor(posthog) {
        this.posthog = posthog;
    }
    handleTrackBillCreatedEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.BILL_CREATED,
            properties: {},
        });
    }
    handleTrackEditedBillEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.BILL_EDITED,
            properties: {},
        });
    }
    handleTrackDeletedBillEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.BILL_DELETED,
            properties: {},
        });
    }
};
exports.BillEventsTracker = BillEventsTracker;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bill.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], BillEventsTracker.prototype, "handleTrackBillCreatedEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bill.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], BillEventsTracker.prototype, "handleTrackEditedBillEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bill.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], BillEventsTracker.prototype, "handleTrackDeletedBillEvent", null);
exports.BillEventsTracker = BillEventsTracker = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [EventTracker_service_1.EventTrackerService])
], BillEventsTracker);
//# sourceMappingURL=BillEventsTracker.js.map