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
exports.SubscriptionsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const SubscriptionApplication_1 = require("./SubscriptionApplication");
const EnsureTenantIsInitialized_guard_1 = require("../Tenancy/EnsureTenantIsInitialized.guard");
const EnsureTenantIsSeeded_guards_1 = require("../Tenancy/EnsureTenantIsSeeded.guards");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const Authorization_guard_1 = require("../Roles/Authorization.guard");
const Permission_guard_1 = require("../Roles/Permission.guard");
const RequirePermission_decorator_1 = require("../Roles/RequirePermission.decorator");
const SkipSubscriptionCheck_decorator_1 = require("./decorators/SkipSubscriptionCheck.decorator");
const SubscriptionResponse_dto_1 = require("./dtos/SubscriptionResponse.dto");
const SubscriptionsListResponse_dto_1 = require("./dtos/SubscriptionsListResponse.dto");
const SubscriptionPlansResponse_dto_1 = require("./dtos/SubscriptionPlansResponse.dto");
const StripeBillingBody_dto_1 = require("./dtos/StripeBillingBody.dto");
const StripeSessionResponse_dto_1 = require("./dtos/StripeSessionResponse.dto");
let SubscriptionsController = class SubscriptionsController {
    constructor(subscriptionApp) {
        this.subscriptionApp = subscriptionApp;
    }
    async getSubscriptions() {
        const subscriptions = await this.subscriptionApp.getSubscriptions();
        return { subscriptions };
    }
    async getPlans() {
        const plans = await this.subscriptionApp.getPlans();
        return { plans };
    }
    async createCheckoutSession(body) {
        return this.subscriptionApp.createCheckoutSession(body.planSlug);
    }
    async createPortalSession() {
        return this.subscriptionApp.createPortalSession();
    }
    async syncCheckoutSession(body) {
        await this.subscriptionApp.syncCheckoutSession(body.sessionId);
        return { status: 'synced' };
    }
    async changeSubscriptionPlan(body) {
        await this.subscriptionApp.changeSubscriptionPlan(body.planSlug);
        return { message: 'The subscription plan has been changed.' };
    }
    async cancelSubscription() {
        await this.subscriptionApp.cancelSubscription();
        return {
            status: 200,
            message: 'The organization subscription has been canceled.',
        };
    }
    async resumeSubscription() {
        await this.subscriptionApp.resumeSubscription();
        return {
            status: 200,
            message: 'The organization subscription has been resumed.',
        };
    }
};
exports.SubscriptionsController = SubscriptionsController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get all subscriptions for the current tenant' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'List of subscriptions retrieved successfully',
        schema: { $ref: (0, swagger_1.getSchemaPath)(SubscriptionsListResponse_dto_1.SubscriptionsListResponseDto) },
    }),
    (0, common_1.HttpCode)(200),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SubscriptionsController.prototype, "getSubscriptions", null);
__decorate([
    (0, common_1.Get)('plans'),
    (0, swagger_1.ApiOperation)({ summary: 'Get the Bigcapital Cloud plan catalog' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Plan catalog retrieved successfully',
        schema: { $ref: (0, swagger_1.getSchemaPath)(SubscriptionPlansResponse_dto_1.GetSubscriptionPlansResponseDto) },
    }),
    (0, common_1.HttpCode)(200),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SubscriptionsController.prototype, "getPlans", null);
__decorate([
    (0, common_1.Post)('stripe/checkout_session'),
    (0, RequirePermission_decorator_1.RequirePermission)('manage', 'all'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({
        summary: 'Create a Stripe Checkout session for a subscription plan',
    }),
    (0, swagger_1.ApiBody)({ type: StripeBillingBody_dto_1.CreateStripeCheckoutSessionBodyDto }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Checkout session created successfully',
        schema: { $ref: (0, swagger_1.getSchemaPath)(StripeSessionResponse_dto_1.StripeCheckoutSessionResponseDto) },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [StripeBillingBody_dto_1.CreateStripeCheckoutSessionBodyDto]),
    __metadata("design:returntype", Promise)
], SubscriptionsController.prototype, "createCheckoutSession", null);
__decorate([
    (0, common_1.Post)('stripe/portal_session'),
    (0, RequirePermission_decorator_1.RequirePermission)('manage', 'all'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Create a Stripe Customer Portal session' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Portal session created successfully',
        schema: { $ref: (0, swagger_1.getSchemaPath)(StripeSessionResponse_dto_1.StripeSessionResponseDto) },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SubscriptionsController.prototype, "createPortalSession", null);
__decorate([
    (0, common_1.Post)('stripe/sync'),
    (0, RequirePermission_decorator_1.RequirePermission)('manage', 'all'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({
        summary: 'Synchronize a completed Stripe Checkout session',
    }),
    (0, swagger_1.ApiBody)({ type: StripeBillingBody_dto_1.SyncStripeCheckoutSessionBodyDto }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Checkout session synchronized successfully',
        schema: { $ref: (0, swagger_1.getSchemaPath)(StripeSessionResponse_dto_1.StripeSyncCheckoutSessionResponseDto) },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [StripeBillingBody_dto_1.SyncStripeCheckoutSessionBodyDto]),
    __metadata("design:returntype", Promise)
], SubscriptionsController.prototype, "syncCheckoutSession", null);
__decorate([
    (0, common_1.Post)('change'),
    (0, RequirePermission_decorator_1.RequirePermission)('manage', 'all'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({
        summary: 'Change the subscription plan of the current organization',
    }),
    (0, swagger_1.ApiBody)({ type: StripeBillingBody_dto_1.ChangeSubscriptionPlanBodyDto }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Subscription plan changed successfully',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [StripeBillingBody_dto_1.ChangeSubscriptionPlanBodyDto]),
    __metadata("design:returntype", Promise)
], SubscriptionsController.prototype, "changeSubscriptionPlan", null);
__decorate([
    (0, common_1.Post)('cancel'),
    (0, RequirePermission_decorator_1.RequirePermission)('manage', 'all'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Cancel the current organization subscription' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Subscription canceled successfully',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SubscriptionsController.prototype, "cancelSubscription", null);
__decorate([
    (0, common_1.Post)('resume'),
    (0, RequirePermission_decorator_1.RequirePermission)('manage', 'all'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Resume the current organization subscription' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Subscription resumed successfully',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SubscriptionsController.prototype, "resumeSubscription", null);
exports.SubscriptionsController = SubscriptionsController = __decorate([
    (0, common_1.Controller)('subscription'),
    (0, swagger_1.ApiTags)('Subscriptions'),
    (0, swagger_1.ApiExtraModels)(SubscriptionResponse_dto_1.SubscriptionResponseDto, SubscriptionsListResponse_dto_1.SubscriptionsListResponseDto, SubscriptionPlansResponse_dto_1.GetSubscriptionPlansResponseDto, StripeSessionResponse_dto_1.StripeCheckoutSessionResponseDto, StripeSessionResponse_dto_1.StripeSessionResponseDto, StripeSessionResponse_dto_1.StripeSyncCheckoutSessionResponseDto),
    (0, EnsureTenantIsInitialized_guard_1.IgnoreTenantInitializedRoute)(),
    (0, EnsureTenantIsSeeded_guards_1.IgnoreTenantSeededRoute)(),
    (0, SkipSubscriptionCheck_decorator_1.SkipSubscriptionCheck)(),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [SubscriptionApplication_1.SubscriptionApplication])
], SubscriptionsController);
//# sourceMappingURL=Subscriptions.controller.js.map