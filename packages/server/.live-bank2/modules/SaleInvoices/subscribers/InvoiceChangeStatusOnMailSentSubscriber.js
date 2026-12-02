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
exports.InvoiceChangeStatusOnMailSentSubscriber = void 0;
const common_1 = require("@nestjs/common");
const DeliverSaleInvoice_service_1 = require("../commands/DeliverSaleInvoice.service");
const constants_1 = require("../constants");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const ServiceError_1 = require("../../Items/ServiceError");
let InvoiceChangeStatusOnMailSentSubscriber = class InvoiceChangeStatusOnMailSentSubscriber {
    constructor(markInvoiceDelivedService) {
        this.markInvoiceDelivedService = markInvoiceDelivedService;
    }
    async markInvoiceDelivered({ saleInvoiceId, messageOptions: _messageOptions, }) {
        try {
            await this.markInvoiceDelivedService.deliverSaleInvoice(saleInvoiceId);
        }
        catch (error) {
            if (error instanceof ServiceError_1.ServiceError &&
                error.errorType === constants_1.ERRORS.SALE_INVOICE_ALREADY_DELIVERED) {
            }
            else {
                throw error;
            }
        }
    }
};
exports.InvoiceChangeStatusOnMailSentSubscriber = InvoiceChangeStatusOnMailSentSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onMailReminderSent),
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onMailSent),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], InvoiceChangeStatusOnMailSentSubscriber.prototype, "markInvoiceDelivered", null);
exports.InvoiceChangeStatusOnMailSentSubscriber = InvoiceChangeStatusOnMailSentSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [DeliverSaleInvoice_service_1.DeliverSaleInvoice])
], InvoiceChangeStatusOnMailSentSubscriber);
//# sourceMappingURL=InvoiceChangeStatusOnMailSentSubscriber.js.map