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
exports.StripePlanSyncService = void 0;
const common_1 = require("@nestjs/common");
const Plan_1 = require("../models/Plan");
const ServiceError_1 = require("../../Items/ServiceError");
const types_1 = require("../types");
const StripeBillingService_1 = require("./StripeBillingService");
const plan_sync_util_1 = require("./plan-sync.util");
let StripePlanSyncService = class StripePlanSyncService {
    constructor(stripeBilling, planModel) {
        this.stripeBilling = stripeBilling;
        this.planModel = planModel;
    }
    async ensurePlanSynced(plan) {
        this.stripeBilling.assertBillingAvailable();
        if (Number(plan.price) <= 0) {
            throw new ServiceError_1.ServiceError(types_1.ERRORS.STRIPE_PLAN_NOT_LINKED, 'The selected plan is not a paid plan.');
        }
        const { productId, priceId } = await (0, plan_sync_util_1.ensureStripeProductAndPrice)(this.stripeBilling.stripe, plan);
        if (plan.stripeProductId !== productId || plan.stripePriceId !== priceId) {
            await plan.$query().patch({
                stripeProductId: productId,
                stripePriceId: priceId,
            });
        }
        return this.planModel.query().findById(plan.id).throwIfNotFound();
    }
};
exports.StripePlanSyncService = StripePlanSyncService;
exports.StripePlanSyncService = StripePlanSyncService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(Plan_1.Plan.name)),
    __metadata("design:paramtypes", [StripeBillingService_1.StripeBillingService, Object])
], StripePlanSyncService);
//# sourceMappingURL=StripePlanSyncService.js.map