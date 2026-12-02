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
exports.PdfTemplateEventsTracker = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const event_tracker_1 = require("../event-tracker");
const EventTracker_service_1 = require("../EventTracker.service");
const events_1 = require("../../../common/events/events");
let PdfTemplateEventsTracker = class PdfTemplateEventsTracker {
    constructor(posthog) {
        this.posthog = posthog;
    }
    handleTrackPdfTemplateCreatedEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.PDF_TEMPLATE_CREATED,
            properties: {},
        });
    }
    handleTrackEditedPdfTemplateEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.PDF_TEMPLATE_EDITED,
            properties: {},
        });
    }
    handleTrackDeletedPdfTemplateEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.PDF_TEMPLATE_DELETED,
            properties: {},
        });
    }
    handleTrackAssignedAsDefaultPdfTemplateEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.PDF_TEMPLATE_ASSIGNED_DEFAULT,
            properties: {},
        });
    }
};
exports.PdfTemplateEventsTracker = PdfTemplateEventsTracker;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.pdfTemplate.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PdfTemplateEventsTracker.prototype, "handleTrackPdfTemplateCreatedEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.pdfTemplate.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PdfTemplateEventsTracker.prototype, "handleTrackEditedPdfTemplateEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.pdfTemplate.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PdfTemplateEventsTracker.prototype, "handleTrackDeletedPdfTemplateEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.pdfTemplate.onAssignedDefault),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PdfTemplateEventsTracker.prototype, "handleTrackAssignedAsDefaultPdfTemplateEvent", null);
exports.PdfTemplateEventsTracker = PdfTemplateEventsTracker = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [EventTracker_service_1.EventTrackerService])
], PdfTemplateEventsTracker);
//# sourceMappingURL=PdfTemplateEventsTracker.js.map