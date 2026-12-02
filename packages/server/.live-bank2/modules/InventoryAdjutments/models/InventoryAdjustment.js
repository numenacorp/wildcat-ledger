"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var InventoryAdjustment_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.InventoryAdjustment = void 0;
const objection_1 = require("objection");
const TenantBaseModel_1 = require("../../System/models/TenantBaseModel");
const InjectModelMeta_decorator_1 = require("../../Tenancy/TenancyModels/decorators/InjectModelMeta.decorator");
const InventoryAdjustment_meta_1 = require("./InventoryAdjustment.meta");
let InventoryAdjustment = InventoryAdjustment_1 = class InventoryAdjustment extends TenantBaseModel_1.TenantBaseModel {
    static get tableName() {
        return 'inventory_adjustments';
    }
    get timestamps() {
        return ['createdAt'];
    }
    static get virtualAttributes() {
        return ['formattedType', 'inventoryDirection', 'isPublished'];
    }
    get formattedType() {
        return InventoryAdjustment_1.getFormattedType(this.type);
    }
    get inventoryDirection() {
        return InventoryAdjustment_1.getInventoryDirection(this.type);
    }
    get isPublished() {
        return !!this.publishedAt;
    }
    static getInventoryDirection(type) {
        const directions = {
            increment: 'IN',
            decrement: 'OUT',
        };
        return directions[type] || '';
    }
    static getFormattedType(type) {
        const types = {
            increment: 'inventory_adjustment.type.increment',
            decrement: 'inventory_adjustment.type.decrement',
        };
        return types[type];
    }
    static get relationMappings() {
        const { InventoryAdjustmentEntry } = require('./InventoryAdjustmentEntry');
        const { Account } = require('../../Accounts/models/Account.model');
        return {
            entries: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: InventoryAdjustmentEntry,
                join: {
                    from: 'inventory_adjustments.id',
                    to: 'inventory_adjustments_entries.adjustmentId',
                },
            },
            adjustmentAccount: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Account,
                join: {
                    from: 'inventory_adjustments.adjustmentAccountId',
                    to: 'accounts.id',
                },
            },
        };
    }
};
exports.InventoryAdjustment = InventoryAdjustment;
exports.InventoryAdjustment = InventoryAdjustment = InventoryAdjustment_1 = __decorate([
    (0, InjectModelMeta_decorator_1.InjectModelMeta)(InventoryAdjustment_meta_1.InventoryAdjustmentMeta)
], InventoryAdjustment);
//# sourceMappingURL=InventoryAdjustment.js.map