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
exports.PlanSubscriptionRepository = void 0;
const TenantRepository_1 = require("../../../common/repository/TenantRepository");
const SubscriptionPeriod_1 = require("../SubscriptionPeriod");
const PlanSubscription_1 = require("../models/PlanSubscription");
const common_1 = require("@nestjs/common");
const SystemDB_constants_1 = require("../../System/SystemDB/SystemDB.constants");
const knex_1 = require("knex");
let PlanSubscriptionRepository = class PlanSubscriptionRepository extends TenantRepository_1.TenantRepository {
    constructor(tenantDBKnex) {
        super();
        this.tenantDBKnex = tenantDBKnex;
    }
    get model() {
        return PlanSubscription_1.PlanSubscription.bindKnex(this.tenantDBKnex);
    }
    newSubscription(tenantId, planId, invoiceInterval, invoicePeriod, subscriptionSlug, payload) {
        const period = new SubscriptionPeriod_1.SubscriptionPeriod(invoiceInterval, invoicePeriod);
        const model = {
            tenantId,
            slug: subscriptionSlug,
            planId,
            startsAt: period.getStartDate(),
            endsAt: payload?.endsAt ?? period.getEndDate(),
            trialEndsAt: payload?.trialEndsAt ?? null,
            stripeSubscriptionId: payload?.stripeSubscriptionId || null,
        };
        return this.model.query().insert({ ...model });
    }
};
exports.PlanSubscriptionRepository = PlanSubscriptionRepository;
exports.PlanSubscriptionRepository = PlanSubscriptionRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(SystemDB_constants_1.SystemKnexConnection)),
    __metadata("design:paramtypes", [Function])
], PlanSubscriptionRepository);
//# sourceMappingURL=PlanSubscription.repository.js.map