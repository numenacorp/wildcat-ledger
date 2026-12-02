"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SaleEstimate = void 0;
const moment = require("moment");
const objection_1 = require("objection");
const lodash_1 = require("lodash");
const TenantBaseModel_1 = require("../../System/models/TenantBaseModel");
const ExportableModel_decorator_1 = require("../../Export/decorators/ExportableModel.decorator");
const Import_decorator_1 = require("../../Import/decorators/Import.decorator");
const InjectModelMeta_decorator_1 = require("../../Tenancy/TenancyModels/decorators/InjectModelMeta.decorator");
const SaleEstimate_meta_1 = require("./SaleEstimate.meta");
const sanitizeSortDirection_1 = require("../../DynamicListing/DynamicFilter/sanitizeSortDirection");
const Discount_1 = require("../../../common/types/Discount");
const InjectModelDefaultViews_decorator_1 = require("../../Views/decorators/InjectModelDefaultViews.decorator");
const constants_1 = require("../constants");
const InjectAttachable_decorator_1 = require("../../Attachments/decorators/InjectAttachable.decorator");
let SaleEstimate = class SaleEstimate extends TenantBaseModel_1.TenantBaseModel {
    static get tableName() {
        return 'sales_estimates';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get virtualAttributes() {
        return [
            'localAmount',
            'isDelivered',
            'isExpired',
            'isConvertedToInvoice',
            'isApproved',
            'isRejected',
            'discountAmount',
            'discountPercentage',
            'total',
            'totalLocal',
            'subtotal',
            'subtotalLocal',
        ];
    }
    get subtotal() {
        return this.amount;
    }
    get subtotalLocal() {
        return this.localAmount;
    }
    get discountAmount() {
        return this.discountType === Discount_1.DiscountType.Amount
            ? this.discount
            : this.subtotal * (this.discount / 100);
    }
    get discountPercentage() {
        return this.discountType === Discount_1.DiscountType.Percentage ? this.discount : null;
    }
    get total() {
        const adjustmentAmount = (0, lodash_1.defaultTo)(this.adjustment, 0);
        return this.subtotal - this.discountAmount - adjustmentAmount;
    }
    get totalLocal() {
        return this.total * this.exchangeRate;
    }
    get localAmount() {
        return this.amount * this.exchangeRate;
    }
    get isConvertedToInvoice() {
        return !!(this.convertedToInvoiceId && this.convertedToInvoiceAt);
    }
    get isDelivered() {
        return !!this.deliveredAt;
    }
    get isExpired() {
        return false;
    }
    get isApproved() {
        return !!this.approvedAt;
    }
    get isRejected() {
        return !!this.rejectedAt;
    }
    static get resourceable() {
        return true;
    }
    static get modifiers() {
        return {
            draft(query) {
                query.where('delivered_at', null);
            },
            delivered(query) {
                query.whereNot('delivered_at', null);
            },
            expired(query) {
                query.where('expiration_date', '<', moment().format('YYYY-MM-DD'));
            },
            rejected(query) {
                query.whereNot('rejected_at', null);
            },
            invoiced(query) {
                query.whereNot('converted_to_invoice_at', null);
            },
            approved(query) {
                query.whereNot('approved_at', null);
            },
            orderByStatus(query, order) {
                const dir = (0, sanitizeSortDirection_1.sanitizeSortDirection)(order);
                query.orderByRaw(`delivered_at is null ${dir}`);
            },
            filterByStatus(query, filterType) {
                switch (filterType) {
                    case 'draft':
                        query.modify('draft');
                        break;
                    case 'delivered':
                        query.modify('delivered');
                        break;
                    case 'approved':
                        query.modify('approved');
                        break;
                    case 'rejected':
                        query.modify('rejected');
                        break;
                    case 'invoiced':
                        query.modify('invoiced');
                        break;
                    case 'expired':
                        query.modify('expired');
                        break;
                }
            },
        };
    }
    static get relationMappings() {
        const { ItemEntry, } = require('../../TransactionItemEntry/models/ItemEntry');
        const { Customer } = require('../../Customers/models/Customer');
        const { Branch } = require('../../Branches/models/Branch.model');
        const { Warehouse } = require('../../Warehouses/models/Warehouse.model');
        const { Document } = require('../../ChromiumlyTenancy/models/Document');
        const { PdfTemplateModel, } = require('../../PdfTemplate/models/PdfTemplate');
        return {
            customer: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Customer,
                join: {
                    from: 'sales_estimates.customerId',
                    to: 'contacts.id',
                },
                filter(query) {
                    query.where('contact_service', 'customer');
                },
            },
            entries: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: ItemEntry,
                join: {
                    from: 'sales_estimates.id',
                    to: 'items_entries.referenceId',
                },
                filter(builder) {
                    builder.where('reference_type', 'SaleEstimate');
                    builder.orderBy('index', 'ASC');
                },
            },
            branch: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Branch,
                join: {
                    from: 'sales_estimates.branchId',
                    to: 'branches.id',
                },
            },
            warehouse: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Warehouse,
                join: {
                    from: 'sales_estimates.warehouseId',
                    to: 'warehouses.id',
                },
            },
            attachments: {
                relation: objection_1.Model.ManyToManyRelation,
                modelClass: Document,
                join: {
                    from: 'sales_estimates.id',
                    through: {
                        from: 'document_links.modelId',
                        to: 'document_links.documentId',
                    },
                    to: 'documents.id',
                },
                filter(query) {
                    query.where('model_ref', 'SaleEstimate');
                },
            },
            pdfTemplate: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: PdfTemplateModel,
                join: {
                    from: 'sales_estimates.pdfTemplateId',
                    to: 'pdf_templates.id',
                },
            },
        };
    }
    static get searchRoles() {
        return [
            { fieldKey: 'amount', comparator: 'equals' },
            { condition: 'or', fieldKey: 'estimate_number', comparator: 'contains' },
            { condition: 'or', fieldKey: 'reference_no', comparator: 'contains' },
        ];
    }
    static get preventMutateBaseCurrency() {
        return true;
    }
};
exports.SaleEstimate = SaleEstimate;
exports.SaleEstimate = SaleEstimate = __decorate([
    (0, InjectAttachable_decorator_1.InjectAttachable)(),
    (0, ExportableModel_decorator_1.ExportableModel)(),
    (0, Import_decorator_1.ImportableModel)(),
    (0, InjectModelMeta_decorator_1.InjectModelMeta)(SaleEstimate_meta_1.SaleEstimateMeta),
    (0, InjectModelDefaultViews_decorator_1.InjectModelDefaultViews)(constants_1.SaleEstimateDefaultViews)
], SaleEstimate);
//# sourceMappingURL=SaleEstimate.js.map