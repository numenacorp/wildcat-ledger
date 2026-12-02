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
exports.GetSubscriptionsService = void 0;
const common_1 = require("@nestjs/common");
const GetSubscriptionsTransformer_1 = require("./GetSubscriptionsTransformer");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const PlanSubscription_1 = require("../models/PlanSubscription");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
let GetSubscriptionsService = class GetSubscriptionsService {
    constructor(transformer, tenancyContext, planSubscriptionModel) {
        this.transformer = transformer;
        this.tenancyContext = tenancyContext;
        this.planSubscriptionModel = planSubscriptionModel;
    }
    async getSubscriptions() {
        const tenant = await this.tenancyContext.getTenant();
        const subscriptions = await this.planSubscriptionModel
            .query()
            .where('tenant_id', tenant.id)
            .withGraphFetched('plan');
        return this.transformer.transform(subscriptions, new GetSubscriptionsTransformer_1.GetSubscriptionsTransformer(), {});
    }
};
exports.GetSubscriptionsService = GetSubscriptionsService;
exports.GetSubscriptionsService = GetSubscriptionsService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(PlanSubscription_1.PlanSubscription.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable,
        TenancyContext_service_1.TenancyContext, Object])
], GetSubscriptionsService);
//# sourceMappingURL=GetSubscriptions.service.js.map