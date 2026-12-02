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
var StartTrialSubscriptionService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.StartTrialSubscriptionService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const Plan_1 = require("../models/Plan");
const PlanSubscription_1 = require("../models/PlanSubscription");
const PlanSubscription_repository_1 = require("../repositories/PlanSubscription.repository");
const DEFAULT_TRIAL_DAYS = 15;
const TRIAL_PLAN_SLUG = 'go-monthly';
const FALLBACK_PLAN_SLUG = 'free';
let StartTrialSubscriptionService = StartTrialSubscriptionService_1 = class StartTrialSubscriptionService {
    constructor(configService, subscriptionRepository, planModel, planSubscriptionModel) {
        this.configService = configService;
        this.subscriptionRepository = subscriptionRepository;
        this.planModel = planModel;
        this.planSubscriptionModel = planSubscriptionModel;
        this.logger = new common_1.Logger(StartTrialSubscriptionService_1.name);
    }
    async execute(tenantId) {
        if (this.configService.get('cloud.hostedOnCloud') !== true) {
            return;
        }
        const existingSubscription = await this.planSubscriptionModel
            .query()
            .findOne({ tenantId, slug: 'main' });
        if (existingSubscription) {
            return;
        }
        const plan = (await this.planModel
            .query()
            .findOne({ slug: TRIAL_PLAN_SLUG, active: true })) ??
            (await this.planModel.query().findOne({ slug: FALLBACK_PLAN_SLUG }));
        if (!plan) {
            this.logger.error(`Unable to start a trial for tenant ${tenantId}: no trial plan exists.`);
            return;
        }
        const configuredDays = this.configService.get('cloud.freeTrialDays');
        const trialDays = Number.isFinite(configuredDays) && configuredDays > 0
            ? configuredDays
            : DEFAULT_TRIAL_DAYS;
        const startsAt = new Date();
        const trialEndsAt = new Date(startsAt.getTime() + trialDays * 24 * 60 * 60 * 1000);
        await this.subscriptionRepository.newSubscription(tenantId, plan.id, 'month', 1, 'main', { trialEndsAt, endsAt: trialEndsAt });
    }
};
exports.StartTrialSubscriptionService = StartTrialSubscriptionService;
exports.StartTrialSubscriptionService = StartTrialSubscriptionService = StartTrialSubscriptionService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(Plan_1.Plan.name)),
    __param(3, (0, common_1.Inject)(PlanSubscription_1.PlanSubscription.name)),
    __metadata("design:paramtypes", [config_1.ConfigService,
        PlanSubscription_repository_1.PlanSubscriptionRepository, Object, Object])
], StartTrialSubscriptionService);
//# sourceMappingURL=StartTrialSubscription.service.js.map