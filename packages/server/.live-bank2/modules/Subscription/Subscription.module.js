"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubscriptionModule = void 0;
const common_1 = require("@nestjs/common");
const Socket_module_1 = require("../Socket/Socket.module");
const SubscribeFreeOnSignupCommunity_1 = require("./subscribers/SubscribeFreeOnSignupCommunity");
const TriggerInvalidateCacheOnSubscriptionChange_1 = require("./subscribers/TriggerInvalidateCacheOnSubscriptionChange");
const Subscriptions_controller_1 = require("./Subscriptions.controller");
const SystemModels_module_1 = require("../System/SystemModels/SystemModels.module");
const PlanSubscription_1 = require("./models/PlanSubscription");
const Plan_1 = require("./models/Plan");
const StripeWebhookEvent_1 = require("./models/StripeWebhookEvent");
const SubscriptionApplication_1 = require("./SubscriptionApplication");
const Tenancy_module_1 = require("../Tenancy/Tenancy.module");
const NewSubscription_service_1 = require("./commands/NewSubscription.service");
const GetSubscriptions_service_1 = require("./queries/GetSubscriptions.service");
const PlanSubscription_repository_1 = require("./repositories/PlanSubscription.repository");
const GetPlans_service_1 = require("./stripe/GetPlans.service");
const StripeBillingService_1 = require("./stripe/StripeBillingService");
const StripePlanSyncService_1 = require("./stripe/StripePlanSyncService");
const CreateStripeCheckoutSession_service_1 = require("./stripe/CreateStripeCheckoutSession.service");
const CreateStripePortalSession_service_1 = require("./stripe/CreateStripePortalSession.service");
const SyncStripeCheckoutSession_service_1 = require("./stripe/SyncStripeCheckoutSession.service");
const ChangeStripeSubscription_service_1 = require("./stripe/ChangeStripeSubscription.service");
const CancelStripeSubscription_service_1 = require("./stripe/CancelStripeSubscription.service");
const ResumeStripeSubscription_service_1 = require("./stripe/ResumeStripeSubscription.service");
const SyncStripeSubscription_service_1 = require("./stripe/SyncStripeSubscription.service");
const StripeBillingWebhooks_service_1 = require("./stripe/StripeBillingWebhooks.service");
const StripeBillingWebhooks_controller_1 = require("./stripe/StripeBillingWebhooks.controller");
const StartTrialSubscription_service_1 = require("./commands/StartTrialSubscription.service");
const StartTrialOnSignupCloud_1 = require("./subscribers/StartTrialOnSignupCloud");
const StartTrialOnWorkspaceCreatedCloud_1 = require("./subscribers/StartTrialOnWorkspaceCreatedCloud");
const SubscriptionAccess_service_1 = require("./access/SubscriptionAccess.service");
const SubscriptionAccess_guard_1 = require("./guards/SubscriptionAccess.guard");
const core_1 = require("@nestjs/core");
const models = [
    (0, SystemModels_module_1.InjectSystemModel)(Plan_1.Plan),
    (0, SystemModels_module_1.InjectSystemModel)(PlanSubscription_1.PlanSubscription),
    (0, SystemModels_module_1.InjectSystemModel)(StripeWebhookEvent_1.StripeWebhookEvent),
];
let SubscriptionModule = class SubscriptionModule {
};
exports.SubscriptionModule = SubscriptionModule;
exports.SubscriptionModule = SubscriptionModule = __decorate([
    (0, common_1.Module)({
        imports: [Tenancy_module_1.TenancyModule, Socket_module_1.SocketModule],
        providers: [
            ...models,
            PlanSubscription_repository_1.PlanSubscriptionRepository,
            NewSubscription_service_1.NewSubscriptionService,
            StartTrialSubscription_service_1.StartTrialSubscriptionService,
            GetSubscriptions_service_1.GetSubscriptionsService,
            GetPlans_service_1.GetPlansService,
            StripeBillingService_1.StripeBillingService,
            StripePlanSyncService_1.StripePlanSyncService,
            CreateStripeCheckoutSession_service_1.CreateStripeCheckoutSessionService,
            CreateStripePortalSession_service_1.CreateStripePortalSessionService,
            SyncStripeCheckoutSession_service_1.SyncStripeCheckoutSessionService,
            ChangeStripeSubscription_service_1.ChangeStripeSubscriptionService,
            CancelStripeSubscription_service_1.CancelStripeSubscriptionService,
            ResumeStripeSubscription_service_1.ResumeStripeSubscriptionService,
            SyncStripeSubscription_service_1.SyncStripeSubscriptionService,
            StripeBillingWebhooks_service_1.StripeBillingWebhooksService,
            SubscribeFreeOnSignupCommunity_1.SubscribeFreeOnSignupCommunity,
            StartTrialOnSignupCloud_1.StartTrialOnSignupCloud,
            StartTrialOnWorkspaceCreatedCloud_1.StartTrialOnWorkspaceCreatedCloud,
            TriggerInvalidateCacheOnSubscriptionChange_1.TriggerInvalidateCacheOnSubscriptionChange,
            SubscriptionApplication_1.SubscriptionApplication,
            SubscriptionAccess_service_1.SubscriptionAccessService,
            SubscriptionAccess_guard_1.SubscriptionAccessGuard,
            {
                provide: core_1.APP_GUARD,
                useClass: SubscriptionAccess_guard_1.SubscriptionAccessGuard,
            },
        ],
        controllers: [Subscriptions_controller_1.SubscriptionsController, StripeBillingWebhooks_controller_1.StripeBillingWebhooksController],
        exports: [...models, SubscriptionAccess_service_1.SubscriptionAccessService, SubscriptionAccess_guard_1.SubscriptionAccessGuard],
    })
], SubscriptionModule);
//# sourceMappingURL=Subscription.module.js.map