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
exports.SaleEstimateEventsTracker = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const EventTracker_service_1 = require("../EventTracker.service");
const event_tracker_1 = require("../event-tracker");
const events_1 = require("../../../common/events/events");
let SaleEstimateEventsTracker = class SaleEstimateEventsTracker {
    constructor(posthog) {
        this.posthog = posthog;
    }
    handleTrackEstimateCreatedEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.SALE_ESTIMATE_CREATED,
            properties: {},
        });
    }
    handleTrackEditedEstimateEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.SALE_ESTIMATE_EDITED,
            properties: {},
        });
    }
    handleTrackDeletedEstimateEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.SALE_ESTIMATE_DELETED,
            properties: {},
        });
    }
    handleTrackPdfViewedEstimateEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.SALE_ESTIMATE_PDF_VIEWED,
            properties: {},
        });
    }
    handleTrackViewedEstimateEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.SALE_ESTIMATE_VIEWED,
            properties: {},
        });
    }
    handleTrackMailSentEstimateEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.SALE_ESTIMATE_MAIL_SENT,
            properties: {},
        });
    }
};
exports.SaleEstimateEventsTracker = SaleEstimateEventsTracker;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleEstimate.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SaleEstimateEventsTracker.prototype, "handleTrackEstimateCreatedEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleEstimate.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SaleEstimateEventsTracker.prototype, "handleTrackEditedEstimateEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleEstimate.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SaleEstimateEventsTracker.prototype, "handleTrackDeletedEstimateEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleEstimate.onPdfViewed),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SaleEstimateEventsTracker.prototype, "handleTrackPdfViewedEstimateEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleEstimate.onViewed),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SaleEstimateEventsTracker.prototype, "handleTrackViewedEstimateEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleEstimate.onMailSent),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SaleEstimateEventsTracker.prototype, "handleTrackMailSentEstimateEvent", null);
exports.SaleEstimateEventsTracker = SaleEstimateEventsTracker = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [EventTracker_service_1.EventTrackerService])
], SaleEstimateEventsTracker);
//# sourceMappingURL=SaleEstimateEventsTracker.js.map