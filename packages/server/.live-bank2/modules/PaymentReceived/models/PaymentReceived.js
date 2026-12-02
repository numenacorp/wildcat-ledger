"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentReceived = void 0;
const objection_1 = require("objection");
const TenantBaseModel_1 = require("../../System/models/TenantBaseModel");
const ExportableModel_decorator_1 = require("../../Export/decorators/ExportableModel.decorator");
const Import_decorator_1 = require("../../Import/decorators/Import.decorator");
const InjectModelMeta_decorator_1 = require("../../Tenancy/TenancyModels/decorators/InjectModelMeta.decorator");
const PaymentReceived_meta_1 = require("./PaymentReceived.meta");
const InjectModelDefaultViews_decorator_1 = require("../../Views/decorators/InjectModelDefaultViews.decorator");
const constants_1 = require("../constants");
const InjectAttachable_decorator_1 = require("../../Attachments/decorators/InjectAttachable.decorator");
let PaymentReceived = class PaymentReceived extends TenantBaseModel_1.TenantBaseModel {
    static get tableName() {
        return 'payment_receives';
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
    static get resourceable() {
        return true;
    }
    static get relationMappings() {
        const { PaymentReceivedEntry } = require('./PaymentReceivedEntry');
        const { AccountTransaction, } = require('../../Accounts/models/AccountTransaction.model');
        const { Customer } = require('../../Customers/models/Customer');
        const { Account } = require('../../Accounts/models/Account.model');
        const { Branch } = require('../../Branches/models/Branch.model');
        const { DocumentModel, } = require('../../Attachments/models/Document.model');
        const { PdfTemplateModel, } = require('../../PdfTemplate/models/PdfTemplate');
        return {
            customer: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Customer,
                join: {
                    from: 'payment_receives.customerId',
                    to: 'contacts.id',
                },
                filter: (query) => {
                    query.where('contact_service', 'customer');
                },
            },
            depositAccount: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Account,
                join: {
                    from: 'payment_receives.depositAccountId',
                    to: 'accounts.id',
                },
            },
            entries: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: PaymentReceivedEntry,
                join: {
                    from: 'payment_receives.id',
                    to: 'payment_receives_entries.paymentReceiveId',
                },
                filter: (query) => {
                    query.orderBy('index', 'ASC');
                },
            },
            transactions: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: AccountTransaction,
                join: {
                    from: 'payment_receives.id',
                    to: 'accounts_transactions.referenceId',
                },
                filter: (builder) => {
                    builder.where('reference_type', 'PaymentReceive');
                },
            },
            branch: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Branch,
                join: {
                    from: 'payment_receives.branchId',
                    to: 'branches.id',
                },
            },
            attachments: {
                relation: objection_1.Model.ManyToManyRelation,
                modelClass: DocumentModel,
                join: {
                    from: 'payment_receives.id',
                    through: {
                        from: 'document_links.modelId',
                        to: 'document_links.documentId',
                    },
                    to: 'documents.id',
                },
                filter(query) {
                    query.where('model_ref', 'PaymentReceived');
                },
            },
            pdfTemplate: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: PdfTemplateModel,
                join: {
                    from: 'payment_receives.pdfTemplateId',
                    to: 'pdf_templates.id',
                },
            },
        };
    }
    static get searchRoles() {
        return [
            { fieldKey: 'payment_receive_no', comparator: 'contains' },
            { condition: 'or', fieldKey: 'reference_no', comparator: 'contains' },
            { condition: 'or', fieldKey: 'amount', comparator: 'equals' },
        ];
    }
    static get preventMutateBaseCurrency() {
        return true;
    }
};
exports.PaymentReceived = PaymentReceived;
exports.PaymentReceived = PaymentReceived = __decorate([
    (0, InjectAttachable_decorator_1.InjectAttachable)(),
    (0, ExportableModel_decorator_1.ExportableModel)(),
    (0, Import_decorator_1.ImportableModel)(),
    (0, InjectModelMeta_decorator_1.InjectModelMeta)(PaymentReceived_meta_1.PaymentReceivedMeta),
    (0, InjectModelDefaultViews_decorator_1.InjectModelDefaultViews)(constants_1.PaymentReceivedDefaultViews)
], PaymentReceived);
//# sourceMappingURL=PaymentReceived.js.map