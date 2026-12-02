"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreditNote = void 0;
const objection_1 = require("objection");
const Discount_1 = require("../../../common/types/Discount");
const ExportableModel_decorator_1 = require("../../Export/decorators/ExportableModel.decorator");
const Import_decorator_1 = require("../../Import/decorators/Import.decorator");
const TenantBaseModel_1 = require("../../System/models/TenantBaseModel");
const InjectModelMeta_decorator_1 = require("../../Tenancy/TenancyModels/decorators/InjectModelMeta.decorator");
const CreditNote_meta_1 = require("./CreditNote.meta");
const sanitizeSortDirection_1 = require("../../DynamicListing/DynamicFilter/sanitizeSortDirection");
const InjectModelDefaultViews_decorator_1 = require("../../Views/decorators/InjectModelDefaultViews.decorator");
const constants_1 = require("../constants");
const InjectAttachable_decorator_1 = require("../../Attachments/decorators/InjectAttachable.decorator");
let CreditNote = class CreditNote extends TenantBaseModel_1.TenantBaseModel {
    static get tableName() {
        return 'credit_notes';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get virtualAttributes() {
        return [
            'localAmount',
            'isDraft',
            'isPublished',
            'isOpen',
            'isClosed',
            'creditsRemaining',
            'creditsUsed',
            'subtotal',
            'subtotalLocal',
            'discountAmount',
            'discountAmountLocal',
            'discountPercentage',
            'total',
            'totalLocal',
            'adjustmentLocal',
        ];
    }
    get localAmount() {
        return this.amount * this.exchangeRate;
    }
    get subtotal() {
        return this.amount;
    }
    get subtotalLocal() {
        return this.subtotal * this.exchangeRate;
    }
    get discountAmount() {
        return this.discountType === Discount_1.DiscountType.Amount
            ? this.discount
            : this.subtotal * (this.discount / 100);
    }
    get discountAmountLocal() {
        return this.discountAmount ? this.discountAmount * this.exchangeRate : null;
    }
    get discountPercentage() {
        return this.discountType === Discount_1.DiscountType.Percentage ? this.discount : null;
    }
    get adjustmentLocal() {
        return this.adjustment ? this.adjustment * this.exchangeRate : null;
    }
    get total() {
        return this.subtotal - this.discountAmount + this.adjustment;
    }
    get totalLocal() {
        return this.total * this.exchangeRate;
    }
    get isDraft() {
        return !this.openedAt;
    }
    get isPublished() {
        return !!this.openedAt;
    }
    get isOpen() {
        return !!this.openedAt && this.creditsRemaining > 0;
    }
    get isClosed() {
        return this.openedAt && this.creditsRemaining === 0;
    }
    get creditsRemaining() {
        return Math.max(this.amount - this.refundedAmount - this.invoicesAmount, 0);
    }
    get creditsUsed() {
        return this.refundedAmount + this.invoicesAmount;
    }
    static get modifiers() {
        return {
            draft(query) {
                query.where('opened_at', null);
            },
            published(query) {
                query.whereNot('opened_at', null);
            },
            open(query) {
                query
                    .where((0, objection_1.raw)(`COALESCE(REFUNDED_AMOUNT) + COALESCE(INVOICES_AMOUNT) <
            COALESCE(AMOUNT)`))
                    .modify('published');
            },
            closed(query) {
                query
                    .where((0, objection_1.raw)(`COALESCE(REFUNDED_AMOUNT) + COALESCE(INVOICES_AMOUNT) =
            COALESCE(AMOUNT)`))
                    .modify('published');
            },
            filterByStatus(query, filterType) {
                switch (filterType) {
                    case 'draft':
                        query.modify('draft');
                        break;
                    case 'published':
                        query.modify('published');
                        break;
                    case 'open':
                    default:
                        query.modify('open');
                        break;
                    case 'closed':
                        query.modify('closed');
                        break;
                }
            },
            sortByStatus(query, order) {
                const dir = (0, sanitizeSortDirection_1.sanitizeSortDirection)(order);
                query.orderByRaw(`COALESCE(REFUNDED_AMOUNT) + COALESCE(INVOICES_AMOUNT) = COALESCE(AMOUNT) ${dir}`);
            },
        };
    }
    static get relationMappings() {
        const { AccountTransaction, } = require('../../Accounts/models/AccountTransaction.model');
        const { ItemEntry, } = require('../../TransactionItemEntry/models/ItemEntry');
        const { Customer } = require('../../Customers/models/Customer');
        const { Branch } = require('../../Branches/models/Branch.model');
        const { Document } = require('../../ChromiumlyTenancy/models/Document');
        const { Warehouse } = require('../../Warehouses/models/Warehouse.model');
        const { PdfTemplateModel, } = require('../../PdfTemplate/models/PdfTemplate');
        return {
            entries: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: ItemEntry,
                join: {
                    from: 'credit_notes.id',
                    to: 'items_entries.referenceId',
                },
                filter(builder) {
                    builder.where('reference_type', 'CreditNote');
                    builder.orderBy('index', 'ASC');
                },
            },
            customer: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Customer,
                join: {
                    from: 'credit_notes.customerId',
                    to: 'contacts.id',
                },
                filter(query) {
                    query.where('contact_service', 'Customer');
                },
            },
            transactions: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: AccountTransaction,
                join: {
                    from: 'credit_notes.id',
                    to: 'accounts_transactions.referenceId',
                },
                filter(builder) {
                    builder.where('reference_type', 'CreditNote');
                },
            },
            branch: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Branch,
                join: {
                    from: 'credit_notes.branchId',
                    to: 'branches.id',
                },
            },
            warehouse: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Warehouse,
                join: {
                    from: 'credit_notes.warehouseId',
                    to: 'warehouses.id',
                },
            },
            attachments: {
                relation: objection_1.Model.ManyToManyRelation,
                modelClass: Document,
                join: {
                    from: 'credit_notes.id',
                    through: {
                        from: 'document_links.modelId',
                        to: 'document_links.documentId',
                    },
                    to: 'documents.id',
                },
                filter(query) {
                    query.where('model_ref', 'CreditNote');
                },
            },
            pdfTemplate: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: PdfTemplateModel,
                join: {
                    from: 'credit_notes.pdfTemplateId',
                    to: 'pdf_templates.id',
                },
            },
        };
    }
    static get searchable() {
        return true;
    }
    static get searchRoles() {
        return [
            { fieldKey: 'credit_number', comparator: 'contains' },
            { condition: 'or', fieldKey: 'reference_no', comparator: 'contains' },
            { condition: 'or', fieldKey: 'amount', comparator: 'equals' },
        ];
    }
    static get preventMutateBaseCurrency() {
        return true;
    }
};
exports.CreditNote = CreditNote;
exports.CreditNote = CreditNote = __decorate([
    (0, InjectAttachable_decorator_1.InjectAttachable)(),
    (0, ExportableModel_decorator_1.ExportableModel)(),
    (0, Import_decorator_1.ImportableModel)(),
    (0, InjectModelMeta_decorator_1.InjectModelMeta)(CreditNote_meta_1.CreditNoteMeta),
    (0, InjectModelDefaultViews_decorator_1.InjectModelDefaultViews)(constants_1.CreditNoteDefaultViews)
], CreditNote);
//# sourceMappingURL=CreditNote.js.map