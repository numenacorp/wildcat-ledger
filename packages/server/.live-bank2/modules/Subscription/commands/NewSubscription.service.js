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
exports.NewSubscriptionService = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
const Plan_1 = require("../models/Plan");
const NotAllowedChangeSubscriptionPlan_1 = require("../exceptions/NotAllowedChangeSubscriptionPlan");
const PlanSubscription_repository_1 = require("../repositories/PlanSubscription.repository");
let NewSubscriptionService = class NewSubscriptionService {
    constructor(eventEmitter, tenancyContext, subscriptionRepository, planModel) {
        this.eventEmitter = eventEmitter;
        this.tenancyContext = tenancyContext;
        this.subscriptionRepository = subscriptionRepository;
        this.planModel = planModel;
    }
    async execute(planSlug, subscriptionSlug = 'main', payload) {
        const tenant = await this.tenancyContext.getTenant();
        const plan = await this.planModel
            .query()
            .findOne('slug', planSlug)
            .throwIfNotFound();
        const isFree = Number(plan.price) === 0;
        const invoiceInterval = plan.invoiceInterval;
        const invoicePeriod = isFree ? Infinity : plan.invoicePeriod;
        const subscription = await tenant
            .$relatedQuery('subscriptions')
            .modify('subscriptionBySlug', subscriptionSlug)
            .first();
        if (subscription && subscription.active()) {
            throw new NotAllowedChangeSubscriptionPlan_1.NotAllowedChangeSubscriptionPlan();
        }
        else if (subscription && subscription.inactive()) {
            await subscription.renew(invoiceInterval, invoicePeriod);
        }
        else {
            await this.subscriptionRepository.newSubscription(tenant.id, plan.id, invoiceInterval, invoicePeriod, subscriptionSlug, payload);
        }
    }
};
exports.NewSubscriptionService = NewSubscriptionService;
exports.NewSubscriptionService = NewSubscriptionService = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(Plan_1.Plan.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        TenancyContext_service_1.TenancyContext,
        PlanSubscription_repository_1.PlanSubscriptionRepository, Object])
], NewSubscriptionService);
//# sourceMappingURL=NewSubscription.service.js.map