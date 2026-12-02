"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SaleReceipt = void 0;
const objection_1 = require("objection");
const lodash_1 = require("lodash");
const R = require("ramda");
const Model_1 = require("../../../models/Model");
const Discount_1 = require("../../../common/types/Discount");
const MetadataModel_1 = require("../../DynamicListing/models/MetadataModel");
const ResourcableModel_1 = require("../../Resource/models/ResourcableModel");
const CustomViewBaseModel_1 = require("../../CustomViews/CustomViewBaseModel");
const SearchableBaseModel_1 = require("../../DynamicListing/models/SearchableBaseModel");
const ExportableModel_decorator_1 = require("../../Export/decorators/ExportableModel.decorator");
const Import_decorator_1 = require("../../Import/decorators/Import.decorator");
const InjectModelMeta_decorator_1 = require("../../Tenancy/TenancyModels/decorators/InjectModelMeta.decorator");
const InjectAttachable_decorator_1 = require("../../Attachments/decorators/InjectAttachable.decorator");
const SaleReceipt_meta_1 = require("./SaleReceipt.meta");
const sanitizeSortDirection_1 = require("../../DynamicListing/DynamicFilter/sanitizeSortDirection");
const InjectModelDefaultViews_decorator_1 = require("../../Views/decorators/InjectModelDefaultViews.decorator");
const constants_1 = require("../constants");
const ExtendedModel = R.pipe(CustomViewBaseModel_1.CustomViewBaseModelMixin, SearchableBaseModel_1.SearchableBaseModelMixin, ResourcableModel_1.ResourceableModelMixin, MetadataModel_1.MetadataModelMixin)(Model_1.BaseModel);
let SaleReceipt = class SaleReceipt extends ExtendedModel {
    static get tableName() {
        return 'sales_receipts';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get virtualAttributes() {
        return [
            'localAmount',
            'subtotal',
            'subtotalLocal',
            'total',
            'totalLocal',
            'adjustment',
            'adjustmentLocal',
            'discountAmount',
            'discountAmountLocal',
            'discountPercentage',
            'paid',
            'paidLocal',
            'isClosed',
            'isDraft',
        ];
    }
    get localAmount() {
        return this.amount * this.exchangeRate;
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
    get discountAmountLocal() {
        return this.discountAmount ? this.discountAmount * this.exchangeRate : null;
    }
    get discountPercentage() {
        return this.discountType === Discount_1.DiscountType.Percentage ? this.discount : null;
    }
    get total() {
        const adjustmentAmount = (0, lodash_1.defaultTo)(this.adjustment, 0);
        return this.subtotal - this.discountAmount + adjustmentAmount;
    }
    get totalLocal() {
        return this.total * this.exchangeRate;
    }
    get adjustmentLocal() {
        return this.adjustment * this.exchangeRate;
    }
    get paid() {
        return this.total;
    }
    get paidLocal() {
        return this.paid * this.exchangeRate;
    }
    get isClosed() {
        return !!this.closedAt;
    }
    get isDraft() {
        return !this.closedAt;
    }
    static get modifiers() {
        return {
            closed(query) {
                query.whereNot('closed_at', null);
            },
            draft(query) {
                query.where('closed_at', null);
            },
            sortByStatus(query, order) {
                const dir = (0, sanitizeSortDirection_1.sanitizeSortDirection)(order);
                query.orderByRaw(`CLOSED_AT IS NULL ${dir}`);
            },
            filterByStatus(query, status) {
                switch (status) {
                    case 'draft':
                        query.modify('draft');
                        break;
                    case 'closed':
                    default:
                        query.modify('closed');
                        break;
                }
            },
        };
    }
    static get relationMappings() {
        const { Customer } = require('../../Customers/models/Customer');
        const { Account } = require('../../Accounts/models/Account.model');
        const { AccountTransaction, } = require('../../Accounts/models/AccountTransaction.model');
        const { ItemEntry, } = require('../../TransactionItemEntry/models/ItemEntry');
        const { Branch } = require('../../Branches/models/Branch.model');
        const { Document } = require('../../ChromiumlyTenancy/models/Document');
        const { Warehouse } = require('../../Warehouses/models/Warehouse.model');
        return {
            customer: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Customer,
                join: {
                    from: 'sales_receipts.customerId',
                    to: 'contacts.id',
                },
                filter(query) {
                    query.where('contact_service', 'customer');
                },
            },
            depositAccount: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Account,
                join: {
                    from: 'sales_receipts.depositAccountId',
                    to: 'accounts.id',
                },
            },
            entries: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: ItemEntry,
                join: {
                    from: 'sales_receipts.id',
                    to: 'items_entries.referenceId',
                },
                filter(builder) {
                    builder.where('reference_type', 'SaleReceipt');
                    builder.orderBy('index', 'ASC');
                },
            },
            transactions: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: AccountTransaction,
                join: {
                    from: 'sales_receipts.id',
                    to: 'accounts_transactions.referenceId',
                },
                filter(builder) {
                    builder.where('reference_type', 'SaleReceipt');
                },
            },
            branch: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Branch,
                join: {
                    from: 'sales_receipts.branchId',
                    to: 'branches.id',
                },
            },
            warehouse: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Warehouse,
                join: {
                    from: 'sales_receipts.warehouseId',
                    to: 'warehouses.id',
                },
            },
            attachments: {
                relation: objection_1.Model.ManyToManyRelation,
                modelClass: Document,
                join: {
                    from: 'sales_receipts.id',
                    through: {
                        from: 'document_links.modelId',
                        to: 'document_links.documentId',
                    },
                    to: 'documents.id',
                },
                filter(query) {
                    query.where('model_ref', 'SaleReceipt');
                },
            },
        };
    }
    static get searchRoles() {
        return [
            { fieldKey: 'receipt_number', comparator: 'contains' },
            { condition: 'or', fieldKey: 'reference_no', comparator: 'contains' },
            { condition: 'or', fieldKey: 'amount', comparator: 'equals' },
        ];
    }
    static get preventMutateBaseCurrency() {
        return true;
    }
};
exports.SaleReceipt = SaleReceipt;
exports.SaleReceipt = SaleReceipt = __decorate([
    (0, InjectAttachable_decorator_1.InjectAttachable)(),
    (0, ExportableModel_decorator_1.ExportableModel)(),
    (0, Import_decorator_1.ImportableModel)(),
    (0, InjectModelMeta_decorator_1.InjectModelMeta)(SaleReceipt_meta_1.SaleReceiptMeta),
    (0, InjectModelDefaultViews_decorator_1.InjectModelDefaultViews)(constants_1.SaleReceiptDefaultViews)
], SaleReceipt);
//# sourceMappingURL=SaleReceipt.js.map