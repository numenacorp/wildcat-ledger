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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentLinksController = void 0;
const common_1 = require("@nestjs/common");
const PaymentLinksApplication_1 = require("./PaymentLinksApplication");
const swagger_1 = require("@nestjs/swagger");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const GetInvoicePaymentLinkResponse_dto_1 = require("./dtos/GetInvoicePaymentLinkResponse.dto");
const CreateStripeCheckoutSessionResponse_dto_1 = require("./dtos/CreateStripeCheckoutSessionResponse.dto");
const jwt_guard_1 = require("../Auth/guards/jwt.guard");
let PaymentLinksController = class PaymentLinksController {
    constructor(paymentLinkApp) {
        this.paymentLinkApp = paymentLinkApp;
    }
    async getPaymentLinkPublicMeta(paymentLinkId) {
        const data = await this.paymentLinkApp.getInvoicePaymentLink(paymentLinkId);
        return { data };
    }
    async createInvoicePaymentLinkCheckoutSession(paymentLinkId) {
        const session = await this.paymentLinkApp.createInvoicePaymentCheckoutSession(paymentLinkId);
        return session;
    }
    async getPaymentLinkInvoicePdf(paymentLinkId, res) {
        const [pdfContent, filename] = await this.paymentLinkApp.getPaymentLinkInvoicePdf(paymentLinkId);
        res.set({
            'Content-Type': 'application/pdf',
            'Content-Length': pdfContent.length,
            'Content-Disposition': `attachment; filename="${filename}"`,
        });
        res.send(pdfContent);
    }
};
exports.PaymentLinksController = PaymentLinksController;
__decorate([
    (0, common_1.Get)('/:paymentLinkId/invoice'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get payment link public metadata',
        description: 'Retrieves public metadata for an invoice payment link',
    }),
    (0, swagger_1.ApiParam)({
        name: 'paymentLinkId',
        description: 'The ID of the payment link',
        type: 'string',
        required: true,
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Successfully retrieved payment link metadata',
        type: GetInvoicePaymentLinkResponse_dto_1.GetInvoicePaymentLinkResponseWrapperDto,
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Payment link not found' }),
    __param(0, (0, common_1.Param)('paymentLinkId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PaymentLinksController.prototype, "getPaymentLinkPublicMeta", null);
__decorate([
    (0, common_1.Post)('/:paymentLinkId/stripe_checkout_session'),
    (0, swagger_1.ApiOperation)({
        summary: 'Create Stripe checkout session',
        description: 'Creates a Stripe checkout session for an invoice payment link',
    }),
    (0, swagger_1.ApiParam)({
        name: 'paymentLinkId',
        description: 'The ID of the payment link',
        type: 'string',
        required: true,
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Successfully created Stripe checkout session',
        type: CreateStripeCheckoutSessionResponse_dto_1.CreateStripeCheckoutSessionResponseDto,
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Payment link not found' }),
    __param(0, (0, common_1.Param)('paymentLinkId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PaymentLinksController.prototype, "createInvoicePaymentLinkCheckoutSession", null);
__decorate([
    (0, common_1.Get)('/:paymentLinkId/invoice/pdf'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get payment link invoice PDF',
        description: 'Retrieves the PDF of the invoice associated with a payment link',
    }),
    (0, swagger_1.ApiParam)({
        name: 'paymentLinkId',
        description: 'The ID of the payment link',
        type: 'string',
        required: true,
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Successfully retrieved invoice PDF',
        content: {
            'application/pdf': {
                schema: {
                    type: 'string',
                    format: 'binary',
                },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Payment link or invoice not found',
    }),
    __param(0, (0, common_1.Param)('paymentLinkId')),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], PaymentLinksController.prototype, "getPaymentLinkInvoicePdf", null);
exports.PaymentLinksController = PaymentLinksController = __decorate([
    (0, common_1.Controller)('payment-links'),
    (0, swagger_1.ApiTags)('Payment Links'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, jwt_guard_1.PublicRoute)(),
    __metadata("design:paramtypes", [PaymentLinksApplication_1.PaymentLinksApplication])
], PaymentLinksController);
//# sourceMappingURL=PaymentLinks.controller.js.map