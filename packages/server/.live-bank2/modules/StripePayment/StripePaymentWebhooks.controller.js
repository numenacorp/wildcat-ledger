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
exports.StripePaymentWebhooksController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const event_emitter_1 = require("@nestjs/event-emitter");
const config_1 = require("@nestjs/config");
const StripePaymentService_1 = require("./StripePaymentService");
const events_1 = require("../../common/events/events");
const jwt_guard_1 = require("../Auth/guards/jwt.guard");
let StripePaymentWebhooksController = class StripePaymentWebhooksController {
    constructor(stripePaymentService, eventEmitter, configService) {
        this.stripePaymentService = stripePaymentService;
        this.eventEmitter = eventEmitter;
        this.configService = configService;
    }
    async handleWebhook(req, signature) {
        try {
            const rawBody = req.rawBody || req.body;
            const webhooksSecret = this.configService.get('stripePayment.webhooksSecret');
            if (!webhooksSecret) {
                throw new common_1.HttpException('Stripe webhook secret is not configured', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
            }
            if (!signature) {
                throw new common_1.HttpException('Stripe signature header is missing', common_1.HttpStatus.BAD_REQUEST);
            }
            let event;
            try {
                event = this.stripePaymentService.stripe.webhooks.constructEvent(rawBody, signature, webhooksSecret);
            }
            catch (err) {
                throw new common_1.HttpException(`Webhook Error: ${err.message}`, common_1.HttpStatus.BAD_REQUEST);
            }
            switch (event.type) {
                case 'checkout.session.completed':
                    await this.eventEmitter.emitAsync(events_1.events.stripeWebhooks.onCheckoutSessionCompleted, {
                        event,
                    });
                    break;
                case 'account.updated':
                    await this.eventEmitter.emitAsync(events_1.events.stripeWebhooks.onAccountUpdated, {
                        event,
                    });
                    break;
                default:
                    console.log(`Unhandled event type ${event.type}`);
            }
            return { received: true };
        }
        catch (error) {
            if (error instanceof common_1.HttpException) {
                throw error;
            }
            throw new common_1.HttpException(error.message || 'Internal server error', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
};
exports.StripePaymentWebhooksController = StripePaymentWebhooksController;
__decorate([
    (0, common_1.Post)('/'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Listen to Stripe webhooks' }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Headers)('stripe-signature')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], StripePaymentWebhooksController.prototype, "handleWebhook", null);
exports.StripePaymentWebhooksController = StripePaymentWebhooksController = __decorate([
    (0, common_1.Controller)('/webhooks/stripe'),
    (0, swagger_1.ApiTags)('stripe'),
    (0, jwt_guard_1.PublicRoute)(),
    __metadata("design:paramtypes", [StripePaymentService_1.StripePaymentService,
        event_emitter_1.EventEmitter2,
        config_1.ConfigService])
], StripePaymentWebhooksController);
//# sourceMappingURL=StripePaymentWebhooks.controller.js.map