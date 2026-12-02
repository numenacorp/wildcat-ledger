"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WarehouseTransfer = void 0;
const objection_1 = require("objection");
const TenantBaseModel_1 = require("../../System/models/TenantBaseModel");
const InjectModelMeta_decorator_1 = require("../../Tenancy/TenancyModels/decorators/InjectModelMeta.decorator");
const WarehouseTransfer_meta_1 = require("./WarehouseTransfer.meta");
let WarehouseTransfer = class WarehouseTransfer extends TenantBaseModel_1.TenantBaseModel {
    static get tableName() {
        return 'warehouses_transfers';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get virtualAttributes() {
        return ['isInitiated', 'isTransferred'];
    }
    get isInitiated() {
        return !!this.transferInitiatedAt;
    }
    get isTransferred() {
        return !!this.transferDeliveredAt;
    }
    static get modifiers() {
        return {
            filterByDraft(query) {
                query.whereNull('transferInitiatedAt');
                query.whereNull('transferDeliveredAt');
            },
            filterByInTransit(query) {
                query.whereNotNull('transferInitiatedAt');
                query.whereNull('transferDeliveredAt');
            },
            filterByTransferred(query) {
                query.whereNotNull('transferInitiatedAt');
                query.whereNotNull('transferDeliveredAt');
            },
            filterByStatus(query, status) {
                switch (status) {
                    case 'draft':
                    default:
                        return query.modify('filterByDraft');
                    case 'in-transit':
                        return query.modify('filterByInTransit');
                    case 'transferred':
                        return query.modify('filterByTransferred');
                }
            },
        };
    }
    static get relationMappings() {
        const { WarehouseTransferEntry } = require('./WarehouseTransferEntry');
        const { Warehouse } = require('../../Warehouses/models/Warehouse.model');
        return {
            entries: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: WarehouseTransferEntry,
                join: {
                    from: 'warehouses_transfers.id',
                    to: 'warehouses_transfers_entries.warehouseTransferId',
                },
            },
            fromWarehouse: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Warehouse,
                join: {
                    from: 'warehouses_transfers.fromWarehouseId',
                    to: 'warehouses.id',
                },
            },
            toWarehouse: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Warehouse,
                join: {
                    from: 'warehouses_transfers.toWarehouseId',
                    to: 'warehouses.id',
                },
            },
        };
    }
    static get searchRoles() {
        return [
            { fieldKey: 'name', comparator: 'contains' },
            { condition: 'or', fieldKey: 'code', comparator: 'like' },
        ];
    }
};
exports.WarehouseTransfer = WarehouseTransfer;
exports.WarehouseTransfer = WarehouseTransfer = __decorate([
    (0, InjectModelMeta_decorator_1.InjectModelMeta)(WarehouseTransfer_meta_1.WarehouseTransferMeta)
], WarehouseTransfer);
//# sourceMappingURL=WarehouseTransfer.js.map