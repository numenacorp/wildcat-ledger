"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TenantModel = void 0;
const Model_1 = require("../../../models/Model");
const objection_1 = require("objection");
class TenantModel extends Model_1.BaseModel {
    static get virtualAttributes() {
        return ['isReady', 'isBuildRunning', 'isUpgradeRunning', 'isActive'];
    }
    get isReady() {
        return !!(this.initializedAt && this.seededAt);
    }
    get isBuildRunning() {
        return !!this.buildJobId;
    }
    get isUpgradeRunning() {
        return !!this.upgradeJobId;
    }
    get isActive() {
        return !this.isInactive && !this.isDeleting;
    }
    static get relationMappings() {
        const { PlanSubscription, } = require('../../Subscription/models/PlanSubscription');
        const { TenantMetadata } = require('./TenantMetadataModel');
        return {
            metadata: {
                relation: objection_1.Model.HasOneRelation,
                modelClass: TenantMetadata,
                join: {
                    from: 'tenants.id',
                    to: 'tenants_metadata.tenantId',
                },
            },
            subscriptions: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: PlanSubscription,
                join: {
                    from: 'tenants.id',
                    to: 'subscription_plan_subscriptions.tenantId',
                },
            },
        };
    }
}
exports.TenantModel = TenantModel;
TenantModel.tableName = 'tenants';
//# sourceMappingURL=TenantModel.js.map