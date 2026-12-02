"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var Customer_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.Customer = exports.CustomerQueryBuilder = void 0;
const TenantBaseModel_1 = require("../../System/models/TenantBaseModel");
const InjectModelMeta_decorator_1 = require("../../Tenancy/TenancyModels/decorators/InjectModelMeta.decorator");
const Customer_meta_1 = require("./Customer.meta");
const InjectModelDefaultViews_decorator_1 = require("../../Views/decorators/InjectModelDefaultViews.decorator");
const constants_1 = require("../constants");
const Model_1 = require("../../../models/Model");
class CustomerQueryBuilder extends Model_1.BaseQueryBuilder {
    constructor(...args) {
        super(...args);
        this.onBuild((builder) => {
            if (builder.isFind() || builder.isDelete() || builder.isUpdate()) {
                builder.where('contact_service', 'customer');
            }
        });
    }
}
exports.CustomerQueryBuilder = CustomerQueryBuilder;
let Customer = Customer_1 = class Customer extends TenantBaseModel_1.TenantBaseModel {
    static get tableName() {
        return 'contacts';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get virtualAttributes() {
        return ['localOpeningBalance', 'closingBalance', 'contactNormal'];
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
    get contactAddresses() {
        return [
            {
                mail: this.email,
                label: this.displayName,
                primary: true,
            },
        ].filter((c) => c.mail);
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
                query.select('*', Customer_1.relatedQuery('overDueInvoices', query.knex())
                    .count()
                    .as('countOverdue'));
                query.having('countOverdue', '>', 0);
            },
            unpaid(query) {
                query.whereRaw('`BALANCE` + `OPENING_BALANCE` <> 0');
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
exports.Customer = Customer;
Customer.QueryBuilder = CustomerQueryBuilder;
exports.Customer = Customer = Customer_1 = __decorate([
    (0, InjectModelMeta_decorator_1.InjectModelMeta)(Customer_meta_1.CustomerMeta),
    (0, InjectModelDefaultViews_decorator_1.InjectModelDefaultViews)(constants_1.CustomerDefaultViews)
], Customer);
//# sourceMappingURL=Customer.js.map