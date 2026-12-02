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
exports.SubscriptionApplication = void 0;
const common_1 = require("@nestjs/common");
const NewSubscription_service_1 = require("./commands/NewSubscription.service");
const StartTrialSubscription_service_1 = require("./commands/StartTrialSubscription.service");
const GetSubscriptions_service_1 = require("./queries/GetSubscriptions.service");
const GetPlans_service_1 = require("./stripe/GetPlans.service");
const CreateStripeCheckoutSession_service_1 = require("./stripe/CreateStripeCheckoutSession.service");
const CreateStripePortalSession_service_1 = require("./stripe/CreateStripePortalSession.service");
const SyncStripeCheckoutSession_service_1 = require("./stripe/SyncStripeCheckoutSession.service");
const ChangeStripeSubscription_service_1 = require("./stripe/ChangeStripeSubscription.service");
const CancelStripeSubscription_service_1 = require("./stripe/CancelStripeSubscription.service");
const ResumeStripeSubscription_service_1 = require("./stripe/ResumeStripeSubscription.service");
let SubscriptionApplication = class SubscriptionApplication {
    constructor(createNewSubscriptionService, startTrialSubscriptionService, getSubscriptionsService, getPlansService, createStripeCheckoutSessionService, createStripePortalSessionService, syncStripeCheckoutSessionService, changeStripeSubscriptionService, cancelStripeSubscriptionService, resumeStripeSubscriptionService) {
        this.createNewSubscriptionService = createNewSubscriptionService;
        this.startTrialSubscriptionService = startTrialSubscriptionService;
        this.getSubscriptionsService = getSubscriptionsService;
        this.getPlansService = getPlansService;
        this.createStripeCheckoutSessionService = createStripeCheckoutSessionService;
        this.createStripePortalSessionService = createStripePortalSessionService;
        this.syncStripeCheckoutSessionService = syncStripeCheckoutSessionService;
        this.changeStripeSubscriptionService = changeStripeSubscriptionService;
        this.cancelStripeSubscriptionService = cancelStripeSubscriptionService;
        this.resumeStripeSubscriptionService = resumeStripeSubscriptionService;
    }
    getSubscriptions() {
        return this.getSubscriptionsService.getSubscriptions();
    }
    getPlans() {
        return this.getPlansService.getPlans();
    }
    createCheckoutSession(planSlug) {
        return this.createStripeCheckoutSessionService.execute(planSlug);
    }
    createPortalSession() {
        return this.createStripePortalSessionService.execute();
    }
    syncCheckoutSession(sessionId) {
        return this.syncStripeCheckoutSessionService.execute(sessionId);
    }
    createNewSubscription(planSlug, subscriptionSlug = 'main', payload) {
        return this.createNewSubscriptionService.execute(planSlug, subscriptionSlug, payload);
    }
    startTrial(tenantId) {
        return this.startTrialSubscriptionService.execute(tenantId);
    }
    cancelSubscription() {
        return this.cancelStripeSubscriptionService.execute();
    }
    resumeSubscription() {
        return this.resumeStripeSubscriptionService.execute();
    }
    changeSubscriptionPlan(planSlug) {
        return this.changeStripeSubscriptionService.execute(planSlug);
    }
};
exports.SubscriptionApplication = SubscriptionApplication;
exports.SubscriptionApplication = SubscriptionApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [NewSubscription_service_1.NewSubscriptionService,
        StartTrialSubscription_service_1.StartTrialSubscriptionService,
        GetSubscriptions_service_1.GetSubscriptionsService,
        GetPlans_service_1.GetPlansService,
        CreateStripeCheckoutSession_service_1.CreateStripeCheckoutSessionService,
        CreateStripePortalSession_service_1.CreateStripePortalSessionService,
        SyncStripeCheckoutSession_service_1.SyncStripeCheckoutSessionService,
        ChangeStripeSubscription_service_1.ChangeStripeSubscriptionService,
        CancelStripeSubscription_service_1.CancelStripeSubscriptionService,
        ResumeStripeSubscription_service_1.ResumeStripeSubscriptionService])
], SubscriptionApplication);
//# sourceMappingURL=SubscriptionApplication.js.map