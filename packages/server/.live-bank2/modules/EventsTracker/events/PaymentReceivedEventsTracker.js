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
exports.PaymentReceivedEventsTracker = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const EventTracker_service_1 = require("../EventTracker.service");
const events_1 = require("../../../common/events/events");
const event_tracker_1 = require("../event-tracker");
let PaymentReceivedEventsTracker = class PaymentReceivedEventsTracker {
    constructor(posthog) {
        this.posthog = posthog;
    }
    handleTrackPaymentReceivedCreatedEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.PAYMENT_RECEIVED_CREATED,
            properties: {},
        });
    }
    handleTrackEditedPaymentReceivedEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.PAYMENT_RECEIVED_EDITED,
            properties: {},
        });
    }
    handleTrackDeletedPaymentReceivedEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.PAYMENT_RECEIVED_DELETED,
            properties: {},
        });
    }
    handleTrackPdfViewedPaymentReceivedEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.PAYMENT_RECEIVED_PDF_VIEWED,
            properties: {},
        });
    }
    handleTrackMailSentPaymentReceivedEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.PAYMENT_RECEIVED_MAIL_SENT,
            properties: {},
        });
    }
};
exports.PaymentReceivedEventsTracker = PaymentReceivedEventsTracker;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.paymentReceive.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PaymentReceivedEventsTracker.prototype, "handleTrackPaymentReceivedCreatedEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.paymentReceive.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PaymentReceivedEventsTracker.prototype, "handleTrackEditedPaymentReceivedEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.paymentReceive.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PaymentReceivedEventsTracker.prototype, "handleTrackDeletedPaymentReceivedEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.paymentReceive.onPdfViewed),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PaymentReceivedEventsTracker.prototype, "handleTrackPdfViewedPaymentReceivedEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.paymentReceive.onMailSent),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PaymentReceivedEventsTracker.prototype, "handleTrackMailSentPaymentReceivedEvent", null);
exports.PaymentReceivedEventsTracker = PaymentReceivedEventsTracker = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [EventTracker_service_1.EventTrackerService])
], PaymentReceivedEventsTracker);
//# sourceMappingURL=PaymentReceivedEventsTracker.js.map