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
exports.PaymentLinksApplication = void 0;
const common_1 = require("@nestjs/common");
const GetInvoicePaymentLinkMetadata_1 = require("./GetInvoicePaymentLinkMetadata");
const CreateInvoiceCheckoutSession_1 = require("./CreateInvoiceCheckoutSession");
const GetPaymentLinkInvoicePdf_1 = require("./GetPaymentLinkInvoicePdf");
let PaymentLinksApplication = class PaymentLinksApplication {
    constructor(getInvoicePaymentLinkMetadataService, createInvoiceCheckoutSessionService, getPaymentLinkInvoicePdfService) {
        this.getInvoicePaymentLinkMetadataService = getInvoicePaymentLinkMetadataService;
        this.createInvoiceCheckoutSessionService = createInvoiceCheckoutSessionService;
        this.getPaymentLinkInvoicePdfService = getPaymentLinkInvoicePdfService;
    }
    getInvoicePaymentLink(paymentLinkId) {
        return this.getInvoicePaymentLinkMetadataService.getInvoicePaymentLinkMeta(paymentLinkId);
    }
    createInvoicePaymentCheckoutSession(paymentLinkId) {
        return this.createInvoiceCheckoutSessionService.createInvoiceCheckoutSession(paymentLinkId);
    }
    getPaymentLinkInvoicePdf(paymentLinkId) {
        return this.getPaymentLinkInvoicePdfService.getPaymentLinkInvoicePdf(paymentLinkId);
    }
};
exports.PaymentLinksApplication = PaymentLinksApplication;
exports.PaymentLinksApplication = PaymentLinksApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [GetInvoicePaymentLinkMetadata_1.GetInvoicePaymentLinkMetadata,
        CreateInvoiceCheckoutSession_1.CreateInvoiceCheckoutSession,
        GetPaymentLinkInvoicePdf_1.GetPaymentLinkInvoicePdf])
], PaymentLinksApplication);
//# sourceMappingURL=PaymentLinksApplication.js.map