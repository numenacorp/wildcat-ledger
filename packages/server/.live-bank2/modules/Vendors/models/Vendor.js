"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var Vendor_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.Vendor = exports.VendorQueryBuilder = void 0;
const objection_1 = require("objection");
const Model_1 = require("../../../models/Model");
const TenantBaseModel_1 = require("../../System/models/TenantBaseModel");
const ExportableModel_decorator_1 = require("../../Export/decorators/ExportableModel.decorator");
const InjectModelMeta_decorator_1 = require("../../Tenancy/TenancyModels/decorators/InjectModelMeta.decorator");
const Vendor_meta_1 = require("./Vendor.meta");
const InjectModelDefaultViews_decorator_1 = require("../../Views/decorators/InjectModelDefaultViews.decorator");
const constants_1 = require("../constants");
class VendorQueryBuilder extends Model_1.BaseQueryBuilder {
    constructor(...args) {
        super(...args);
        this.onBuild((builder) => {
            if (builder.isFind() || builder.isDelete() || builder.isUpdate()) {
                builder.where('contact_service', 'vendor');
            }
        });
    }
}
exports.VendorQueryBuilder = VendorQueryBuilder;
let Vendor = Vendor_1 = class Vendor extends TenantBaseModel_1.TenantBaseModel {
    static get tableName() {
        return 'contacts';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get virtualAttributes() {
        return ['closingBalance', 'contactNormal', 'localOpeningBalance'];
    }
    get closingBalance() {
        return this.balance;
    }
    get localOpeningBalance() {
        return this.openingBalance
            ? this.openingBalance * this.openingBalanceExchangeRate
            : 0;
    }
    get contactNormal() {
        return 'debit';
    }
    static get modifiers() {
        return {
            inactiveMode(query, active = false) {
                query.where('active', !active);
            },
            active(query) {
                query.where('active', 1);
            },
            inactive(query) {
                query.where('active', 0);
            },
            overdue(query) {
                query.select('*', Vendor_1.relatedQuery('overdueBills', query.knex())
                    .count()
                    .as('countOverdue'));
                query.having('countOverdue', '>', 0);
            },
            unpaid(query) {
                query.whereRaw('`BALANCE` + `OPENING_BALANCE` <> 0');
            },
        };
    }
    static get relationMappings() {
        const { Bill } = require('../../Bills/models/Bill');
        return {
            bills: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: Bill,
                join: {
                    from: 'contacts.id',
                    to: 'bills.vendorId',
                },
            },
            overdueBills: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: Bill,
                join: {
                    from: 'contacts.id',
                    to: 'bills.vendorId',
                },
                filter: (query) => {
                    query.modify('overdue');
                },
            },
        };
    }
    static get searchRoles() {
        return [
            { fieldKey: 'display_name', comparator: 'contains' },
            { condition: 'or', fieldKey: 'first_name', comparator: 'contains' },
            { condition: 'or', fieldKey: 'last_name', comparator: 'equals' },
            { condition: 'or', fieldKey: 'company_name', comparator: 'equals' },
            { condition: 'or', fieldKey: 'email', comparator: 'equals' },
            { condition: 'or', fieldKey: 'work_phone', comparator: 'equals' },
            { condition: 'or', fieldKey: 'personal_phone', comparator: 'equals' },
            { condition: 'or', fieldKey: 'website', comparator: 'equals' },
        ];
    }
};
exports.Vendor = Vendor;
Vendor.QueryBuilder = VendorQueryBuilder;
exports.Vendor = Vendor = Vendor_1 = __decorate([
    (0, ExportableModel_decorator_1.ExportableModel)(),
    (0, InjectModelMeta_decorator_1.InjectModelMeta)(Vendor_meta_1.VendorMeta),
    (0, InjectModelDefaultViews_decorator_1.InjectModelDefaultViews)(constants_1.VendorDefaultViews)
], Vendor);
//# sourceMappingURL=Vendor.js.map