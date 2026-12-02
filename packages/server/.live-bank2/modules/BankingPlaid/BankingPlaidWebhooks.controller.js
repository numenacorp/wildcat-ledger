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
var BankingPlaidWebhooksController_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankingPlaidWebhooksController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const PlaidItem_dto_1 = require("./dtos/PlaidItem.dto");
const PlaidApplication_1 = require("./PlaidApplication");
const jwt_guard_1 = require("../Auth/guards/jwt.guard");
const SetupPlaidItemTenant_service_1 = require("./command/SetupPlaidItemTenant.service");
const PlaidWebhookVerification_service_1 = require("./PlaidWebhookVerification.service");
let BankingPlaidWebhooksController = BankingPlaidWebhooksController_1 = class BankingPlaidWebhooksController {
    constructor(plaidApplication, setupPlaidItemTenantService, verificationService) {
        this.plaidApplication = plaidApplication;
        this.setupPlaidItemTenantService = setupPlaidItemTenantService;
        this.verificationService = verificationService;
        this.logger = new common_1.Logger(BankingPlaidWebhooksController_1.name);
    }
    async webhooks(req, verification, { itemId, webhookType, webhookCode }) {
        try {
            await this.verificationService.verifyWebhook(req.rawBody, verification);
        }
        catch (err) {
            this.logger.warn(`Plaid webhook verification failed: ${err.message}`);
            throw new common_1.BadRequestException('Invalid Plaid webhook signature');
        }
        return this.setupPlaidItemTenantService.setupPlaidTenant(itemId, () => this.plaidApplication.webhooks(itemId, webhookType, webhookCode));
    }
};
exports.BankingPlaidWebhooksController = BankingPlaidWebhooksController;
__decorate([
    (0, common_1.Post)('webhooks'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Listen to Plaid webhooks' }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Headers)('plaid-verification')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, PlaidItem_dto_1.PlaidWebhookDto]),
    __metadata("design:returntype", Promise)
], BankingPlaidWebhooksController.prototype, "webhooks", null);
exports.BankingPlaidWebhooksController = BankingPlaidWebhooksController = BankingPlaidWebhooksController_1 = __decorate([
    (0, common_1.Controller)('banking/plaid'),
    (0, swagger_1.ApiTags)('banking-plaid'),
    (0, jwt_guard_1.PublicRoute)(),
    __metadata("design:paramtypes", [PlaidApplication_1.PlaidApplication,
        SetupPlaidItemTenant_service_1.SetupPlaidItemTenantService,
        PlaidWebhookVerification_service_1.PlaidWebhookVerificationService])
], BankingPlaidWebhooksController);
//# sourceMappingURL=BankingPlaidWebhooks.controller.js.map