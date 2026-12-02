"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecurringInvoice = void 0;
const objection_1 = require("objection");
const lodash_1 = require("lodash");
const Discount_1 = require("../../../common/types/Discount");
const TenantBaseModel_1 = require("../../System/models/TenantBaseModel");
const InjectModelMeta_decorator_1 = require("../../Tenancy/TenancyModels/decorators/InjectModelMeta.decorator");
const InjectModelDefaultViews_decorator_1 = require("../../Views/decorators/InjectModelDefaultViews.decorator");
const ItemEntry_1 = require("../../TransactionItemEntry/models/ItemEntry");
const Customer_1 = require("../../Customers/models/Customer");
const Branch_model_1 = require("../../Branches/models/Branch.model");
const Warehouse_model_1 = require("../../Warehouses/models/Warehouse.model");
const PdfTemplate_1 = require("../../PdfTemplate/models/PdfTemplate");
const SaleInvoice_1 = require("../../SaleInvoices/models/SaleInvoice");
const sanitizeSortDirection_1 = require("../../DynamicListing/DynamicFilter/sanitizeSortDirection");
const RecurringInvoice_meta_1 = require("./RecurringInvoice.meta");
const constants_1 = require("../constants");
const RecurringInvoice_types_1 = require("../RecurringInvoice.types");
let RecurringInvoice = class RecurringInvoice extends TenantBaseModel_1.TenantBaseModel {
    static get tableName() {
        return 'recurring_invoices';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get virtualAttributes() {
        return [
            'isActive',
            'isPaused',
            'isCompleted',
            'subtotal',
            'taxAmount',
            'discountAmount',
            'total',
            'amount',
        ];
    }
    get isActive() {
        return this.status === RecurringInvoice_types_1.RecurringInvoiceStatus.Active;
    }
    get isPaused() {
        return this.status === RecurringInvoice_types_1.RecurringInvoiceStatus.Paused;
    }
    get isCompleted() {
        return this.status === RecurringInvoice_types_1.RecurringInvoiceStatus.Completed;
    }
    get subtotal() {
        return (0, lodash_1.sumBy)(this.entries || [], (entry) => entry.amount);
    }
    get taxAmount() {
        return (0, lodash_1.sumBy)(this.entries || [], (entry) => entry.taxAmount);
    }
    get discountAmount() {
        const discount = Number(this.discount) || 0;
        return this.discountType === Discount_1.DiscountType.Amount
            ? discount
            : this.subtotal * (discount / 100);
    }
    get total() {
        const adjustment = Number(this.adjustment) || 0;
        const taxAmount = this.isInclusiveTax ? 0 : this.taxAmount;
        return this.subtotal - this.discountAmount + adjustment + taxAmount;
    }
    get amount() {
        return this.subtotal;
    }
    static get modifiers() {
        return {
            active(query) {
                query.where('status', RecurringInvoice_types_1.RecurringInvoiceStatus.Active);
            },
            paused(query) {
                query.where('status', RecurringInvoice_types_1.RecurringInvoiceStatus.Paused);
            },
            completed(query) {
                query.where('status', RecurringInvoice_types_1.RecurringInvoiceStatus.Completed);
            },
            due(query, today) {
                query.where('status', RecurringInvoice_types_1.RecurringInvoiceStatus.Active);
                query.where('next_invoice_date', '<=', today);
            },
            filterByStatus(query, status) {
                query.where('status', status);
            },
            sortByStatus(query, order) {
                const direction = (0, sanitizeSortDirection_1.sanitizeSortDirection)(order);
                query.orderByRaw(`CASE status
            WHEN 'active' THEN 1
            WHEN 'paused' THEN 2
            WHEN 'completed' THEN 3
            ELSE 4
          END ${direction}`);
            },
        };
    }
    static get relationMappings() {
        return {
            entries: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: ItemEntry_1.ItemEntry,
                join: {
                    from: 'recurring_invoices.id',
                    to: 'items_entries.referenceId',
                },
                filter(builder) {
                    builder.where('reference_type', RecurringInvoice_types_1.RECURRING_INVOICE_REFERENCE_TYPE);
                    builder.orderBy('index', 'ASC');
                },
            },
            customer: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Customer_1.Customer,
                join: {
                    from: 'recurring_invoices.customerId',
                    to: 'contacts.id',
                },
                filter(query) {
                    query.where('contact_service', 'Customer');
                },
            },
            branch: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Branch_model_1.Branch,
                join: {
                    from: 'recurring_invoices.branchId',
                    to: 'branches.id',
                },
            },
            warehouse: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Warehouse_model_1.Warehouse,
                join: {
                    from: 'recurring_invoices.warehouseId',
                    to: 'warehouses.id',
                },
            },
            pdfTemplate: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: PdfTemplate_1.PdfTemplateModel,
                join: {
                    from: 'recurring_invoices.pdfTemplateId',
                    to: 'pdf_templates.id',
                },
            },
            invoices: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: SaleInvoice_1.SaleInvoice,
                join: {
                    from: 'recurring_invoices.id',
                    to: 'sales_invoices.recurringInvoiceId',
                },
            },
        };
    }
    static get searchable() {
        return true;
    }
    static get searchRoles() {
        return [{ fieldKey: 'profile_name', comparator: 'contains' }];
    }
};
exports.RecurringInvoice = RecurringInvoice;
exports.RecurringInvoice = RecurringInvoice = __decorate([
    (0, InjectModelMeta_decorator_1.InjectModelMeta)(RecurringInvoice_meta_1.RecurringInvoiceMeta),
    (0, InjectModelDefaultViews_decorator_1.InjectModelDefaultViews)(constants_1.RecurringInvoiceDefaultViews)
], RecurringInvoice);
//# sourceMappingURL=RecurringInvoice.js.map