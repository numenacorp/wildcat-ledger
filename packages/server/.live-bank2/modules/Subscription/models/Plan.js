"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Plan = void 0;
const SystemModel_1 = require("../../System/models/SystemModel");
const objection_1 = require("objection");
class Plan extends (0, objection_1.mixin)(SystemModel_1.SystemModel) {
    static get tableName() {
        return 'subscription_plans';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get virtualAttributes() {
        return ['isFree', 'hasTrial'];
    }
    static get modifiers() {
        return {
            getFeatureBySlug(builder, featureSlug) {
                builder.where('slug', featureSlug);
            },
        };
    }
    static get relationMappings() {
        const { PlanSubscription } = require('./PlanSubscription');
        return {
            subscriptions: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: PlanSubscription,
                join: {
                    from: 'subscription_plans.id',
                    to: 'subscription_plan_subscriptions.planId',
                },
            },
        };
    }
    isFree() {
        return this.price <= 0;
    }
    isPaid() {
        return !this.isFree();
    }
    hasTrial() {
        return this.trialPeriod && this.trialInterval;
    }
}
exports.Plan = Plan;
//# sourceMappingURL=Plan.js.map