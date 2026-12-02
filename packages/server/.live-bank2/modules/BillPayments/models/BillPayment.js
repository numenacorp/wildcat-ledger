"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BillPayment = void 0;
const objection_1 = require("objection");
const Import_decorator_1 = require("../../Import/decorators/Import.decorator");
const ExportableModel_decorator_1 = require("../../Export/decorators/ExportableModel.decorator");
const InjectModelMeta_decorator_1 = require("../../Tenancy/TenancyModels/decorators/InjectModelMeta.decorator");
const BillPayment_meta_1 = require("./BillPayment.meta");
const TenantBaseModel_1 = require("../../System/models/TenantBaseModel");
const InjectModelDefaultViews_decorator_1 = require("../../Views/decorators/InjectModelDefaultViews.decorator");
const constants_1 = require("../constants");
const InjectAttachable_decorator_1 = require("../../Attachments/decorators/InjectAttachable.decorator");
let BillPayment = class BillPayment extends TenantBaseModel_1.TenantBaseModel {
    static get tableName() {
        return 'bills_payments';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get virtualAttributes() {
        return ['localAmount'];
    }
    get localAmount() {
        return this.amount * this.exchangeRate;
    }
    static get relationMappings() {
        const { BillPaymentEntry } = require('./BillPaymentEntry');
        const { AccountTransaction, } = require('../../Accounts/models/AccountTransaction.model');
        const { Vendor } = require('../../Vendors/models/Vendor');
        const { Account } = require('../../Accounts/models/Account.model');
        const { Branch } = require('../../Branches/models/Branch.model');
        const { Document } = require('../../ChromiumlyTenancy/models/Document');
        return {
            entries: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: BillPaymentEntry,
                join: {
                    from: 'bills_payments.id',
                    to: 'bills_payments_entries.billPaymentId',
                },
                filter: (query) => {
                    query.orderBy('index', 'ASC');
                },
            },
            vendor: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Vendor,
                join: {
                    from: 'bills_payments.vendorId',
                    to: 'contacts.id',
                },
                filter(query) {
                    query.where('contact_service', 'vendor');
                },
            },
            paymentAccount: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Account,
                join: {
                    from: 'bills_payments.paymentAccountId',
                    to: 'accounts.id',
                },
            },
            transactions: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: AccountTransaction,
                join: {
                    from: 'bills_payments.id',
                    to: 'accounts_transactions.referenceId',
                },
                filter(builder) {
                    builder.where('reference_type', 'BillPayment');
                },
            },
            branch: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Branch,
                join: {
                    from: 'bills_payments.branchId',
                    to: 'branches.id',
                },
            },
            attachments: {
                relation: objection_1.Model.ManyToManyRelation,
                modelClass: Document,
                join: {
                    from: 'bills_payments.id',
                    through: {
                        from: 'document_links.modelId',
                        to: 'document_links.documentId',
                    },
                    to: 'documents.id',
                },
                filter(query) {
                    query.where('model_ref', 'BillPayment');
                },
            },
        };
    }
    static get searchRoles() {
        return [
            { fieldKey: 'payment_number', comparator: 'contains' },
            { condition: 'or', fieldKey: 'reference_no', comparator: 'contains' },
            { condition: 'or', fieldKey: 'amount', comparator: 'equals' },
        ];
    }
    static get preventMutateBaseCurrency() {
        return true;
    }
};
exports.BillPayment = BillPayment;
exports.BillPayment = BillPayment = __decorate([
    (0, InjectAttachable_decorator_1.InjectAttachable)(),
    (0, Import_decorator_1.ImportableModel)(),
    (0, ExportableModel_decorator_1.ExportableModel)(),
    (0, InjectModelMeta_decorator_1.InjectModelMeta)(BillPayment_meta_1.BillPaymentMeta),
    (0, InjectModelDefaultViews_decorator_1.InjectModelDefaultViews)(constants_1.BillPaymentDefaultViews)
], BillPayment);
//# sourceMappingURL=BillPayment.js.map