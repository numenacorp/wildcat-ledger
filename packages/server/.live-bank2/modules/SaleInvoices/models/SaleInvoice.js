"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SaleInvoice = void 0;
const moment = require("moment");
const objection_1 = require("objection");
const lodash_1 = require("lodash");
const ramda_1 = require("ramda");
const Discount_1 = require("../../../common/types/Discount");
const sanitizeSortDirection_1 = require("../../DynamicListing/DynamicFilter/sanitizeSortDirection");
const TenantBaseModel_1 = require("../../System/models/TenantBaseModel");
const InjectAttachable_decorator_1 = require("../../Attachments/decorators/InjectAttachable.decorator");
const ExportableModel_decorator_1 = require("../../Export/decorators/ExportableModel.decorator");
const InjectModelMeta_decorator_1 = require("../../Tenancy/TenancyModels/decorators/InjectModelMeta.decorator");
const SaleInvoice_meta_1 = require("./SaleInvoice.meta");
const InjectModelDefaultViews_decorator_1 = require("../../Views/decorators/InjectModelDefaultViews.decorator");
const constants_1 = require("../constants");
let SaleInvoice = class SaleInvoice extends TenantBaseModel_1.TenantBaseModel {
    static get tableName() {
        return 'sales_invoices';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    get pluralName() {
        return 'asdfsdf';
    }
    static get virtualAttributes() {
        return [
            'isDelivered',
            'isOverdue',
            'isPartiallyPaid',
            'isFullyPaid',
            'isWrittenoff',
            'isPaid',
            'dueAmount',
            'balanceAmount',
            'remainingDays',
            'overdueDays',
            'subtotal',
            'subtotalLocal',
            'subtotalExludingTax',
            'taxAmountWithheldLocal',
            'discountAmount',
            'discountAmountLocal',
            'discountPercentage',
            'total',
            'totalLocal',
            'writtenoffAmountLocal',
            'adjustmentLocal',
        ];
    }
    get amount() {
        return this.balance;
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
    get subtotalExludingTax() {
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
        const adjustmentAmount = (0, ramda_1.defaultTo)(0, this.adjustment);
        const totalTax = this.isInclusiveTax
            ? 0
            : (0, ramda_1.defaultTo)(0, this.taxAmountWithheld);
        return this.subtotal - this.discountAmount + adjustmentAmount + totalTax;
    }
    get totalLocal() {
        return this.total * this.exchangeRate;
    }
    get isDelivered() {
        return !!this.deliveredAt;
    }
    get isOverdue() {
        return this.overdueDays > 0;
    }
    get balanceAmount() {
        return this.paymentAmount + this.writtenoffAmount + this.creditedAmount;
    }
    get dueAmount() {
        return Math.max(this.total - this.balanceAmount, 0);
    }
    get dueAmountLocal() {
        return this.dueAmount * (0, ramda_1.defaultTo)(1, this.exchangeRate);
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
    get isWrittenoff() {
        return Boolean(this.writtenoffAt);
    }
    get remainingDays() {
        const dateMoment = moment();
        const dueDateMoment = moment(this.dueDate);
        return Math.max(dueDateMoment.diff(dateMoment, 'days'), 0);
    }
    get writtenoffAmountLocal() {
        return this.writtenoffAmount * this.exchangeRate;
    }
    get overdueDays() {
        const dateMoment = moment();
        const dueDateMoment = moment(this.dueDate);
        return Math.max(dateMoment.diff(dueDateMoment, 'days'), 0);
    }
    static get modifiers() {
        return {
            dueInvoices(query) {
                query.where((0, objection_1.raw)(`
            COALESCE(BALANCE, 0) -
            COALESCE(PAYMENT_AMOUNT, 0) -
            COALESCE(WRITTENOFF_AMOUNT, 0) -
            COALESCE(CREDITED_AMOUNT, 0) > 0
        `));
            },
            filterDateRange(query, startDate, endDate, type = 'day') {
                const dateFormat = 'YYYY-MM-DD';
                const fromDate = moment(startDate).startOf(type).format(dateFormat);
                const toDate = moment(endDate).endOf(type).format(dateFormat);
                if (startDate) {
                    query.where('invoice_date', '>=', fromDate);
                }
                if (endDate) {
                    query.where('invoice_date', '<=', toDate);
                }
            },
            draft(query) {
                query.where('delivered_at', null);
            },
            published(query) {
                query.whereNot('delivered_at', null);
            },
            delivered(query) {
                query.whereNot('delivered_at', null);
            },
            unpaid(query) {
                query.where((0, objection_1.raw)('PAYMENT_AMOUNT = 0'));
            },
            overdue(query, asDate = moment().format('YYYY-MM-DD')) {
                query.where('due_date', '<', asDate);
            },
            notOverdue(query, asDate = moment().format('YYYY-MM-DD')) {
                query.where('due_date', '>=', asDate);
            },
            partiallyPaid(query) {
                query.whereNot('payment_amount', 0);
                query.whereNot((0, objection_1.raw)('`PAYMENT_AMOUNT` = `BALANCE`'));
            },
            paid(query) {
                query.where((0, objection_1.raw)('PAYMENT_AMOUNT = BALANCE'));
            },
            fromDate(query, fromDate) {
                query.where('invoice_date', '<=', fromDate);
            },
            sortByStatus(query, order) {
                const dir = (0, sanitizeSortDirection_1.sanitizeSortDirection)(order);
                query.orderByRaw(`PAYMENT_AMOUNT = BALANCE ${dir}`);
            },
            sortByDueAmount(query, order) {
                const dir = (0, sanitizeSortDirection_1.sanitizeSortDirection)(order);
                query.orderByRaw(`BALANCE - PAYMENT_AMOUNT ${dir}`);
            },
            maxInvoiceNo(query, prefix, number) {
                query
                    .select((0, objection_1.raw)(`REPLACE(INVOICE_NO, "${prefix}", "") AS INV_NUMBER`))
                    .havingRaw('CHAR_LENGTH(INV_NUMBER) = ??', [number.length])
                    .orderBy('invNumber', 'DESC')
                    .limit(1)
                    .first();
            },
            byPrefixAndNumber(query, prefix, number) {
                query.where('invoice_no', `${prefix}${number}`);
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
            dueInvoicesFromDate(query, asDate = moment().format('YYYY-MM-DD')) {
                query.modify('dueInvoices');
                query.modify('notOverdue', asDate);
                query.modify('fromDate', asDate);
            },
            overdueInvoicesFromDate(query, asDate = moment().format('YYYY-MM-DD')) {
                query.modify('dueInvoices');
                query.modify('overdue', asDate);
                query.modify('fromDate', asDate);
            },
        };
    }
    static get relationMappings() {
        const { AccountTransaction, } = require('../../Accounts/models/AccountTransaction.model');
        const { ItemEntry, } = require('../../TransactionItemEntry/models/ItemEntry');
        const { Customer } = require('../../Customers/models/Customer');
        const { PaymentReceivedEntry, } = require('../../PaymentReceived/models/PaymentReceivedEntry');
        const { Branch } = require('../../Branches/models/Branch.model');
        const { Warehouse } = require('../../Warehouses/models/Warehouse.model');
        const { Account } = require('../../Accounts/models/Account.model');
        const { TaxRateTransaction, } = require('../../TaxRates/models/TaxRateTransaction.model');
        const { Document } = require('../../ChromiumlyTenancy/models/Document');
        const { MatchedBankTransaction, } = require('../../BankingMatching/models/MatchedBankTransaction');
        const { TransactionPaymentServiceEntry, } = require('../../PaymentServices/models/TransactionPaymentServiceEntry.model');
        const { PdfTemplateModel, } = require('../../PdfTemplate/models/PdfTemplate');
        const { RecurringInvoice, } = require('../../RecurringInvoices/models/RecurringInvoice');
        return {
            recurringInvoice: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: RecurringInvoice,
                join: {
                    from: 'sales_invoices.recurringInvoiceId',
                    to: 'recurring_invoices.id',
                },
            },
            entries: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: ItemEntry,
                join: {
                    from: 'sales_invoices.id',
                    to: 'items_entries.referenceId',
                },
                filter(builder) {
                    builder.where('reference_type', 'SaleInvoice');
                    builder.orderBy('index', 'ASC');
                },
            },
            customer: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Customer,
                join: {
                    from: 'sales_invoices.customerId',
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
                    from: 'sales_invoices.id',
                    to: 'accounts_transactions.referenceId',
                },
                filter(builder) {
                    builder.where('reference_type', 'SaleInvoice');
                },
            },
            paymentEntries: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: PaymentReceivedEntry,
                join: {
                    from: 'sales_invoices.id',
                    to: 'payment_receives_entries.invoiceId',
                },
            },
            branch: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Branch,
                join: {
                    from: 'sales_invoices.branchId',
                    to: 'branches.id',
                },
            },
            warehouse: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Warehouse,
                join: {
                    from: 'sales_invoices.warehouseId',
                    to: 'warehouses.id',
                },
            },
            writtenoffExpenseAccount: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Account,
                join: {
                    from: 'sales_invoices.writtenoffExpenseAccountId',
                    to: 'accounts.id',
                },
            },
            taxes: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: TaxRateTransaction,
                join: {
                    from: 'sales_invoices.id',
                    to: 'tax_rate_transactions.referenceId',
                },
                filter(builder) {
                    builder.where('reference_type', 'SaleInvoice');
                },
            },
            attachments: {
                relation: objection_1.Model.ManyToManyRelation,
                modelClass: Document,
                join: {
                    from: 'sales_invoices.id',
                    through: {
                        from: 'document_links.modelId',
                        to: 'document_links.documentId',
                    },
                    to: 'documents.id',
                },
                filter(query) {
                    query.where('model_ref', 'SaleInvoice');
                },
            },
            matchedBankTransaction: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: MatchedBankTransaction,
                join: {
                    from: 'sales_invoices.id',
                    to: 'matched_bank_transactions.referenceId',
                },
                filter(query) {
                    query.where('reference_type', 'SaleInvoice');
                },
            },
            paymentMethods: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: TransactionPaymentServiceEntry,
                join: {
                    from: 'sales_invoices.id',
                    to: 'transactions_payment_methods.referenceId',
                },
                beforeInsert: (model) => {
                    model.referenceType = 'SaleInvoice';
                },
                filter: (query) => {
                    query.where('reference_type', 'SaleInvoice');
                },
            },
            pdfTemplate: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: PdfTemplateModel,
                join: {
                    from: 'sales_invoices.pdfTemplateId',
                    to: 'pdf_templates.id',
                },
            },
        };
    }
    static async changePaymentAmount(invoiceId, amount, trx) {
        const changeMethod = amount > 0 ? 'increment' : 'decrement';
        await this.query(trx)
            .where('id', invoiceId)[changeMethod]('payment_amount', Math.abs(amount));
    }
    static dueAmountFieldSortQuery(query, role) {
        query.modify('sortByDueAmount', role.order);
    }
    static get searchable() {
        return true;
    }
    static get searchRoles() {
        return [
            { fieldKey: 'invoice_no', comparator: 'contains' },
        ];
    }
    static get preventMutateBaseCurrency() {
        return true;
    }
};
exports.SaleInvoice = SaleInvoice;
exports.SaleInvoice = SaleInvoice = __decorate([
    (0, InjectAttachable_decorator_1.InjectAttachable)(),
    (0, ExportableModel_decorator_1.ExportableModel)(),
    (0, InjectModelMeta_decorator_1.InjectModelMeta)(SaleInvoice_meta_1.SaleInvoiceMeta),
    (0, InjectModelDefaultViews_decorator_1.InjectModelDefaultViews)(constants_1.SaleInvoiceDefaultViews)
], SaleInvoice);
//# sourceMappingURL=SaleInvoice.js.map