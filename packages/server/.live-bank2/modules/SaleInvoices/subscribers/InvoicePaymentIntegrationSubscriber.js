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
exports.InvoicePaymentIntegrationSubscriber = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const lodash_1 = require("lodash");
const events_1 = require("../../../common/events/events");
let InvoicePaymentIntegrationSubscriber = class InvoicePaymentIntegrationSubscriber {
    constructor(eventPublisher) {
        this.eventPublisher = eventPublisher;
    }
    handleCreatePaymentIntegrationEvents({ saleInvoiceDTO: _saleInvoiceDTO, saleInvoice, trx, }) {
        const paymentMethods = saleInvoice.paymentMethods?.filter((method) => method.enable) || [];
        paymentMethods.map(async (paymentMethod) => {
            const payload = {
                ...(0, lodash_1.omit)(paymentMethod, ['id']),
                saleInvoiceId: saleInvoice.id,
                trx,
            };
            await this.eventPublisher.emitAsync(events_1.events.paymentIntegrationLink.onPaymentIntegrationLink, payload);
        });
    }
    handleCreatePaymentIntegrationEventsOnDeleteInvoice({ oldSaleInvoice, trx, }) {
        const paymentMethods = oldSaleInvoice.paymentMethods?.filter((method) => method.enable) || [];
        paymentMethods.map(async (paymentMethod) => {
            const payload = {
                ...(0, lodash_1.omit)(paymentMethod, ['id']),
                oldSaleInvoiceId: oldSaleInvoice.id,
                trx,
            };
            await this.eventPublisher.emitAsync(events_1.events.paymentIntegrationLink.onPaymentIntegrationDeleteLink, payload);
        });
    }
};
exports.InvoicePaymentIntegrationSubscriber = InvoicePaymentIntegrationSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], InvoicePaymentIntegrationSubscriber.prototype, "handleCreatePaymentIntegrationEvents", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onDeleting),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], InvoicePaymentIntegrationSubscriber.prototype, "handleCreatePaymentIntegrationEventsOnDeleteInvoice", null);
exports.InvoicePaymentIntegrationSubscriber = InvoicePaymentIntegrationSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2])
], InvoicePaymentIntegrationSubscriber);
//# sourceMappingURL=InvoicePaymentIntegrationSubscriber.js.map