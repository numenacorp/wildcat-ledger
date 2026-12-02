"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Bill = void 0;
const moment = require("moment");
const objection_1 = require("objection");
const lodash_1 = require("lodash");
const Discount_1 = require("../../../common/types/Discount");
const TenantBaseModel_1 = require("../../System/models/TenantBaseModel");
const ExportableModel_decorator_1 = require("../../Export/decorators/ExportableModel.decorator");
const InjectModelMeta_decorator_1 = require("../../Tenancy/TenancyModels/decorators/InjectModelMeta.decorator");
const Bill_meta_1 = require("./Bill.meta");
const sanitizeSortDirection_1 = require("../../DynamicListing/DynamicFilter/sanitizeSortDirection");
const InjectModelDefaultViews_decorator_1 = require("../../Views/decorators/InjectModelDefaultViews.decorator");
const Bills_constants_1 = require("../Bills.constants");
const InjectAttachable_decorator_1 = require("../../Attachments/decorators/InjectAttachable.decorator");
let Bill = class Bill extends TenantBaseModel_1.TenantBaseModel {
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get virtualAttributes() {
        return [
            'balance',
            'dueAmount',
            'isOpen',
            'isPartiallyPaid',
            'isFullyPaid',
            'isPaid',
            'remainingDays',
            'overdueDays',
            'isOverdue',
            'unallocatedCostAmount',
            'localAmount',
            'localAllocatedCostAmount',
            'billableAmount',
            'amountLocal',
            'discountAmount',
            'discountAmountLocal',
            'discountPercentage',
            'adjustmentLocal',
            'subtotal',
            'subtotalLocal',
            'subtotalExludingTax',
            'taxAmountWithheldLocal',
            'total',
            'totalLocal',
        ];
    }
    get amountLocal() {
        return this.amount * this.exchangeRate;
    }
    get subtotal() {
        return this.amount;
    }
    get subtotalLocal() {
        return this.amountLocal;
    }
    get subtotalExcludingTax() {
        return this.isInclusiveTax
            ? this.subtotal - this.taxAmountWithheld
            : this.subtotal;
    }
    get taxAmountWithheldLocal() {
        return this.taxAmountWithheld * this.exchangeRate;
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
        const adjustmentAmount = (0, lodash_1.defaultTo)(this.adjustment, 0);
        const totalTax = this.isInclusiveTax
            ? 0
            : (0, lodash_1.defaultTo)(this.taxAmountWithheld, 0);
        return this.subtotal - this.discountAmount + adjustmentAmount + totalTax;
    }
    get totalLocal() {
        return this.total * this.exchangeRate;
    }
    get localAmount() {
        return this.amountLocal;
    }
    get localAllocatedCostAmount() {
        return this.allocatedCostAmount * this.exchangeRate;
    }
    get localLandedCostAmount() {
        return this.landedCostAmount * this.exchangeRate;
    }
    get localUnallocatedCostAmount() {
        return this.unallocatedCostAmount * this.exchangeRate;
    }
    get balance() {
        return this.paymentAmount + this.creditedAmount;
    }
    get dueAmount() {
        return Math.max(this.total - this.balance, 0);
    }
    get dueAmountLocal() {
        return this.dueAmount * (0, lodash_1.defaultTo)(this.exchangeRate, 1);
    }
    get isOpen() {
        return !!this.openedAt;
    }
    get isPartiallyPaid() {
        return this.dueAmount !== this.total && this.dueAmount > 0;
    }
    get isFullyPaid() {
        return this.dueAmount === 0;
    }
    get isPaid() {
        return this.isPartiallyPaid || this.isFullyPaid;
    }
    get remainingDays() {
        const currentMoment = moment();
        const dueDateMoment = moment(this.dueDate);
        return Math.max(dueDateMoment.diff(currentMoment, 'days'), 0);
    }
    get overdueDays() {
        const currentMoment = moment();
        const dueDateMoment = moment(this.dueDate);
        return Math.max(currentMoment.diff(dueDateMoment, 'days'), 0);
    }
    get isOverdue() {
        return this.overdueDays > 0;
    }
    get unallocatedCostAmount() {
        return Math.max(this.landedCostAmount - this.allocatedCostAmount, 0);
    }
    get billableAmount() {
        return Math.max(this.total - this.invoicedAmount, 0);
    }
    static get tableName() {
        return 'bills';
    }
    static get modifiers() {
        return {
            draft(query) {
                query.where('opened_at', null);
            },
            published(query) {
                query.whereNot('openedAt', null);
            },
            opened(query) {
                query.whereNot('opened_at', null);
            },
            unpaid(query) {
                query.where('payment_amount', 0);
            },
            dueBills(query) {
                query.where((0, objection_1.raw)(`COALESCE(AMOUNT, 0) -
            COALESCE(PAYMENT_AMOUNT, 0) -
            COALESCE(CREDITED_AMOUNT, 0) > 0
          `));
            },
            overdue(query) {
                query.where('due_date', '<', moment().format('YYYY-MM-DD'));
            },
            notOverdue(query, asDate = moment().format('YYYY-MM-DD')) {
                query.where('due_date', '>=', asDate);
            },
            partiallyPaid(query) {
                query.whereNot('payment_amount', 0);
                query.whereNot((0, objection_1.raw)('`PAYMENT_AMOUNT` = `AMOUNT`'));
            },
            paid(query) {
                query.where((0, objection_1.raw)('`PAYMENT_AMOUNT` = `AMOUNT`'));
            },
            fromDate(query, fromDate) {
                query.where('bill_date', '<=', fromDate);
            },
            sortByStatus(query, order) {
                const dir = (0, sanitizeSortDirection_1.sanitizeSortDirection)(order);
                query.orderByRaw(`PAYMENT_AMOUNT = AMOUNT ${dir}`);
            },
            statusFilter(query, filterType) {
                switch (filterType) {
                    case 'draft':
                        query.modify('draft');
                        break;
                    case 'delivered':
                        query.modify('delivered');
                        break;
                    case 'unpaid':
                        query.modify('unpaid');
                        break;
                    case 'overdue':
                    default:
                        query.modify('overdue');
                        break;
                    case 'partially-paid':
                        query.modify('partiallyPaid');
                        break;
                    case 'paid':
                        query.modify('paid');
                        break;
                }
            },
            filterByBranches(query, branchesIds) {
                const formattedBranchesIds = (0, lodash_1.castArray)(branchesIds);
                query.whereIn('branchId', formattedBranchesIds);
            },
            dueBillsFromDate(query, asDate = moment().format('YYYY-MM-DD')) {
                query.modify('dueBills');
                query.modify('notOverdue');
                query.modify('fromDate', asDate);
            },
            overdueBillsFromDate(query, asDate = moment().format('YYYY-MM-DD')) {
                query.modify('dueBills');
                query.modify('overdue', asDate);
                query.modify('fromDate', asDate);
            },
            billable(query) {
                query.where((0, objection_1.raw)('AMOUNT > INVOICED_AMOUNT'));
            },
        };
    }
    static get relationMappings() {
        const { Vendor } = require('../../Vendors/models/Vendor');
        const { ItemEntry, } = require('../../TransactionItemEntry/models/ItemEntry');
        const { Branch } = require('../../Branches/models/Branch.model');
        const { Warehouse } = require('../../Warehouses/models/Warehouse.model');
        const { TaxRateModel: _TaxRateModel, } = require('../../TaxRates/models/TaxRate.model');
        const { TaxRateTransaction, } = require('../../TaxRates/models/TaxRateTransaction.model');
        const { Document } = require('../../ChromiumlyTenancy/models/Document');
        const { MatchedBankTransaction, } = require('../../BankingMatching/models/MatchedBankTransaction');
        return {
            vendor: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Vendor,
                join: {
                    from: 'bills.vendorId',
                    to: 'contacts.id',
                },
                filter(query) {
                    query.where('contact_service', 'vendor');
                },
            },
            entries: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: ItemEntry,
                join: {
                    from: 'bills.id',
                    to: 'items_entries.referenceId',
                },
                filter(builder) {
                    builder.where('reference_type', 'Bill');
                    builder.orderBy('index', 'ASC');
                },
            },
            branch: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Branch,
                join: {
                    from: 'bills.branchId',
                    to: 'branches.id',
                },
            },
            warehouse: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Warehouse,
                join: {
                    from: 'bills.warehouseId',
                    to: 'warehouses.id',
                },
            },
            taxes: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: TaxRateTransaction,
                join: {
                    from: 'bills.id',
                    to: 'tax_rate_transactions.referenceId',
                },
                filter(builder) {
                    builder.where('reference_type', 'Bill');
                },
            },
            attachments: {
                relation: objection_1.Model.ManyToManyRelation,
                modelClass: Document,
                join: {
                    from: 'bills.id',
                    through: {
                        from: 'document_links.modelId',
                        to: 'document_links.documentId',
                    },
                    to: 'documents.id',
                },
                filter(query) {
                    query.where('model_ref', 'Bill');
                },
            },
            matchedBankTransaction: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: MatchedBankTransaction,
                join: {
                    from: 'bills.id',
                    to: 'matched_bank_transactions.referenceId',
                },
                filter(query) {
                    query.where('reference_type', 'Bill');
                },
            },
        };
    }
    static async getNotFoundBills(billsIds, vendorId) {
        const storedBills = await this.query().onBuild((builder) => {
            builder.whereIn('id', billsIds);
            if (vendorId) {
                builder.where('vendor_id', vendorId);
            }
        });
        const storedBillsIds = storedBills.map((t) => t.id);
        const notFoundBillsIds = (0, lodash_1.difference)(billsIds, storedBillsIds);
        return notFoundBillsIds;
    }
    static changePaymentAmount(billId, amount, trx) {
        const changeMethod = amount > 0 ? 'increment' : 'decrement';
        return this.query(trx)
            .where('id', billId)[changeMethod]('payment_amount', Math.abs(amount));
    }
    static get searchRoles() {
        return [
            { fieldKey: 'bill_number', comparator: 'contains' },
            { condition: 'or', fieldKey: 'reference_no', comparator: 'contains' },
            { condition: 'or', fieldKey: 'amount', comparator: 'equals' },
        ];
    }
    static get preventMutateBaseCurrency() {
        return true;
    }
};
exports.Bill = Bill;
exports.Bill = Bill = __decorate([
    (0, InjectAttachable_decorator_1.InjectAttachable)(),
    (0, ExportableModel_decorator_1.ExportableModel)(),
    (0, InjectModelMeta_decorator_1.InjectModelMeta)(Bill_meta_1.BillMeta),
    (0, InjectModelDefaultViews_decorator_1.InjectModelDefaultViews)(Bills_constants_1.BillDefaultViews)
], Bill);
//# sourceMappingURL=Bill.js.map