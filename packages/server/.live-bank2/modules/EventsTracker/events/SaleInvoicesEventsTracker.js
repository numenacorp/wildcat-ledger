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
exports.SaleInvoiceEventsTracker = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const EventTracker_service_1 = require("../EventTracker.service");
const events_1 = require("../../../common/events/events");
const event_tracker_1 = require("../event-tracker");
let SaleInvoiceEventsTracker = class SaleInvoiceEventsTracker {
    constructor(posthog) {
        this.posthog = posthog;
    }
    handleTrackInvoiceCreatedEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.SALE_INVOICE_CREATED,
            properties: {},
        });
    }
    handleTrackEditedInvoiceEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.SALE_INVOICE_EDITED,
            properties: {},
        });
    }
    handleTrackDeletedInvoiceEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.SALE_INVOICE_DELETED,
            properties: {},
        });
    }
    handleTrackViewedInvoiceEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.SALE_INVOICE_VIEWED,
            properties: {},
        });
    }
    handleTrackPdfViewedInvoiceEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.SALE_INVOICE_PDF_VIEWED,
            properties: {},
        });
    }
    handleTrackMailSentInvoiceEvent({}) {
        this.posthog.trackEvent({
            event: event_tracker_1.SALE_INVOICE_MAIL_SENT,
            properties: {},
        });
    }
};
exports.SaleInvoiceEventsTracker = SaleInvoiceEventsTracker;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SaleInvoiceEventsTracker.prototype, "handleTrackInvoiceCreatedEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SaleInvoiceEventsTracker.prototype, "handleTrackEditedInvoiceEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SaleInvoiceEventsTracker.prototype, "handleTrackDeletedInvoiceEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onViewed),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SaleInvoiceEventsTracker.prototype, "handleTrackViewedInvoiceEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onPdfViewed),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SaleInvoiceEventsTracker.prototype, "handleTrackPdfViewedInvoiceEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onMailSent),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SaleInvoiceEventsTracker.prototype, "handleTrackMailSentInvoiceEvent", null);
exports.SaleInvoiceEventsTracker = SaleInvoiceEventsTracker = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [EventTracker_service_1.EventTrackerService])
], SaleInvoiceEventsTracker);
//# sourceMappingURL=SaleInvoicesEventsTracker.js.map