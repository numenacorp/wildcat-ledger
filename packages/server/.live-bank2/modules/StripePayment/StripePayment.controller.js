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
exports.StripeIntegrationController = void 0;
const common_1 = require("@nestjs/common");
const StripePaymentApplication_1 = require("./StripePaymentApplication");
const swagger_1 = require("@nestjs/swagger");
const GetStripeConnectLinkResponse_dto_1 = require("./dtos/GetStripeConnectLinkResponse.dto");
const ExchangeStripeOAuthBody_dto_1 = require("./dtos/ExchangeStripeOAuthBody.dto");
const CreateStripeAccountLinkBody_dto_1 = require("./dtos/CreateStripeAccountLinkBody.dto");
const CreateStripeAccountLinkResponse_dto_1 = require("./dtos/CreateStripeAccountLinkResponse.dto");
const CreateStripeAccountResponse_dto_1 = require("./dtos/CreateStripeAccountResponse.dto");
const CreateStripeAccountSessionBody_dto_1 = require("./dtos/CreateStripeAccountSessionBody.dto");
const CreateStripeAccountSessionResponse_dto_1 = require("./dtos/CreateStripeAccountSessionResponse.dto");
let StripeIntegrationController = class StripeIntegrationController {
    constructor(stripePaymentApp) {
        this.stripePaymentApp = stripePaymentApp;
    }
    async getStripeConnectLink() {
        const authorizationUri = this.stripePaymentApp.getStripeConnectLink();
        return { url: authorizationUri };
    }
    async exchangeOAuth(body) {
        await this.stripePaymentApp.exchangeStripeOAuthToken(body.code);
        return {};
    }
    async createAccount() {
        const accountId = await this.stripePaymentApp.createStripeAccount();
        return { account_id: accountId };
    }
    async createAccountSession(body) {
        const clientSecret = await this.stripePaymentApp.createAccountSession(body.account ?? '');
        return { client_secret: clientSecret };
    }
    async createAccountLink(body) {
        const clientSecret = await this.stripePaymentApp.createAccountLink(body.stripeAccountId);
        return { clientSecret };
    }
};
exports.StripeIntegrationController = StripeIntegrationController;
__decorate([
    (0, common_1.Get)('/link'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get Stripe Connect link',
        description: 'Retrieves the Stripe OAuth2 Connect authorization URL',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Successfully retrieved Stripe Connect link',
        type: GetStripeConnectLinkResponse_dto_1.GetStripeConnectLinkResponseDto,
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], StripeIntegrationController.prototype, "getStripeConnectLink", null);
__decorate([
    (0, common_1.Post)('/callback'),
    (0, swagger_1.ApiOperation)({
        summary: 'Exchange Stripe OAuth code',
        description: 'Exchanges the Stripe authorization code for user id and access token',
    }),
    (0, swagger_1.ApiBody)({ type: ExchangeStripeOAuthBody_dto_1.ExchangeStripeOAuthBodyDto }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Successfully exchanged OAuth code',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ExchangeStripeOAuthBody_dto_1.ExchangeStripeOAuthBodyDto]),
    __metadata("design:returntype", Promise)
], StripeIntegrationController.prototype, "exchangeOAuth", null);
__decorate([
    (0, common_1.Post)('/account'),
    (0, swagger_1.ApiOperation)({
        summary: 'Create Stripe account',
        description: 'Creates a new Stripe Connect account',
    }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Successfully created Stripe account',
        type: CreateStripeAccountResponse_dto_1.CreateStripeAccountResponseDto,
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], StripeIntegrationController.prototype, "createAccount", null);
__decorate([
    (0, common_1.Post)('/account_session'),
    (0, swagger_1.ApiOperation)({
        summary: 'Create Stripe account session',
        description: 'Creates an account session for the Stripe Connect embedded component',
    }),
    (0, swagger_1.ApiBody)({ type: CreateStripeAccountSessionBody_dto_1.CreateStripeAccountSessionBodyDto }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Successfully created account session',
        type: CreateStripeAccountSessionResponse_dto_1.CreateStripeAccountSessionResponseDto,
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateStripeAccountSessionBody_dto_1.CreateStripeAccountSessionBodyDto]),
    __metadata("design:returntype", Promise)
], StripeIntegrationController.prototype, "createAccountSession", null);
__decorate([
    (0, common_1.Post)('/account_link'),
    (0, swagger_1.ApiOperation)({
        summary: 'Create Stripe account link',
        description: 'Creates a Stripe Connect account link for onboarding',
    }),
    (0, swagger_1.ApiBody)({ type: CreateStripeAccountLinkBody_dto_1.CreateStripeAccountLinkBodyDto }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Successfully created account link',
        type: CreateStripeAccountLinkResponse_dto_1.CreateStripeAccountLinkResponseDto,
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateStripeAccountLinkBody_dto_1.CreateStripeAccountLinkBodyDto]),
    __metadata("design:returntype", Promise)
], StripeIntegrationController.prototype, "createAccountLink", null);
exports.StripeIntegrationController = StripeIntegrationController = __decorate([
    (0, common_1.Controller)('/stripe'),
    (0, swagger_1.ApiTags)('stripe'),
    __metadata("design:paramtypes", [StripePaymentApplication_1.StripePaymentApplication])
], StripeIntegrationController);
//# sourceMappingURL=StripePayment.controller.js.map