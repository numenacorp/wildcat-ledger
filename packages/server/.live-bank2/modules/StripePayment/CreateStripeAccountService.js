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
exports.CreateStripeAccountService = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const StripePaymentService_1 = require("./StripePaymentService");
const events_1 = require("../../common/events/events");
const PaymentIntegration_model_1 = require("./models/PaymentIntegration.model");
let CreateStripeAccountService = class CreateStripeAccountService {
    constructor(stripePaymentService, eventPublisher, paymentIntegrationModel) {
        this.stripePaymentService = stripePaymentService;
        this.eventPublisher = eventPublisher;
        this.paymentIntegrationModel = paymentIntegrationModel;
    }
    async createStripeAccount(stripeAccountDTO) {
        const stripeAccount = await this.stripePaymentService.createAccount();
        const stripeAccountId = stripeAccount.id;
        const parsedStripeAccountDTO = {
            name: 'Stripe',
            ...stripeAccountDTO,
        };
        await this.paymentIntegrationModel().query().insert({
            name: parsedStripeAccountDTO.name,
            accountId: stripeAccountId,
            active: false,
            service: 'Stripe',
        });
        await this.eventPublisher.emitAsync(events_1.events.stripeIntegration.onAccountCreated, {
            stripeAccountDTO,
            stripeAccountId,
        });
        return stripeAccountId;
    }
};
exports.CreateStripeAccountService = CreateStripeAccountService;
exports.CreateStripeAccountService = CreateStripeAccountService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(PaymentIntegration_model_1.PaymentIntegration.name)),
    __metadata("design:paramtypes", [StripePaymentService_1.StripePaymentService,
        event_emitter_1.EventEmitter2, Function])
], CreateStripeAccountService);
//# sourceMappingURL=CreateStripeAccountService.js.map