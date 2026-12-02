"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TenancyModelsModule = void 0;
exports.RegisterTenancyModel = RegisterTenancyModel;
const common_1 = require("@nestjs/common");
const TenancyDB_constants_1 = require("../TenancyDB/TenancyDB.constants");
const Item_1 = require("../../../modules/Items/models/Item");
const Account_model_1 = require("../../Accounts/models/Account.model");
const ItemEntry_1 = require("../../TransactionItemEntry/models/ItemEntry");
const AccountTransaction_model_1 = require("../../Accounts/models/AccountTransaction.model");
const Expense_model_1 = require("../../Expenses/models/Expense.model");
const ExpenseCategory_model_1 = require("../../Expenses/models/ExpenseCategory.model");
const ItemCategory_model_1 = require("../../ItemCategories/models/ItemCategory.model");
const TaxRate_model_1 = require("../../TaxRates/models/TaxRate.model");
const PdfTemplate_1 = require("../../PdfTemplate/models/PdfTemplate");
const Warehouse_model_1 = require("../../Warehouses/models/Warehouse.model");
const ItemWarehouseQuantity_1 = require("../../Warehouses/models/ItemWarehouseQuantity");
const Branch_model_1 = require("../../Branches/models/Branch.model");
const SaleEstimate_1 = require("../../SaleEstimates/models/SaleEstimate");
const Customer_1 = require("../../Customers/models/Customer");
const Contact_1 = require("../../Contacts/models/Contact");
const Document_1 = require("../../ChromiumlyTenancy/models/Document");
const DocumentLink_1 = require("../../ChromiumlyTenancy/models/DocumentLink");
const Vendor_1 = require("../../Vendors/models/Vendor");
const Bill_1 = require("../../Bills/models/Bill");
const BillPayment_1 = require("../../BillPayments/models/BillPayment");
const BillPaymentEntry_1 = require("../../BillPayments/models/BillPaymentEntry");
const VendorCreditAppliedBill_1 = require("../../VendorCreditsApplyBills/models/VendorCreditAppliedBill");
const SaleInvoice_1 = require("../../SaleInvoices/models/SaleInvoice");
const RecurringInvoice_1 = require("../../RecurringInvoices/models/RecurringInvoice");
const PaymentIntegration_model_1 = require("../../StripePayment/models/PaymentIntegration.model");
const PaymentReceivedEntry_1 = require("../../PaymentReceived/models/PaymentReceivedEntry");
const CreditNoteAppliedInvoice_1 = require("../../CreditNotesApplyInvoice/models/CreditNoteAppliedInvoice");
const CreditNote_1 = require("../../CreditNotes/models/CreditNote");
const SaleReceipt_1 = require("../../SaleReceipts/models/SaleReceipt");
const ManualJournal_1 = require("../../ManualJournals/models/ManualJournal");
const ManualJournalEntry_1 = require("../../ManualJournals/models/ManualJournalEntry");
const RefundCreditNote_1 = require("../../CreditNoteRefunds/models/RefundCreditNote");
const VendorCredit_1 = require("../../VendorCredit/models/VendorCredit");
const RefundVendorCredit_1 = require("../../VendorCreditsRefund/models/RefundVendorCredit");
const PaymentReceived_1 = require("../../PaymentReceived/models/PaymentReceived");
const TrackingCategory_1 = require("../../TrackingCategories/models/TrackingCategory");
const TrackingCategoryOption_1 = require("../../TrackingCategories/models/TrackingCategoryOption");
const ManualJournalEntryTrackingCategory_1 = require("../../TrackingCategories/models/ManualJournalEntryTrackingCategory");
const AccountTransactionTrackingCategory_1 = require("../../TrackingCategories/models/AccountTransactionTrackingCategory");
const nestjs_cls_1 = require("nestjs-cls");
const TenantUser_model_1 = require("./models/TenantUser.model");
const models = [
    Item_1.Item,
    Account_model_1.Account,
    ItemEntry_1.ItemEntry,
    AccountTransaction_model_1.AccountTransaction,
    Expense_model_1.Expense,
    ExpenseCategory_model_1.ExpenseCategory,
    ItemCategory_model_1.ItemCategory,
    TaxRate_model_1.TaxRateModel,
    PdfTemplate_1.PdfTemplateModel,
    Warehouse_model_1.Warehouse,
    ItemWarehouseQuantity_1.ItemWarehouseQuantity,
    Branch_model_1.Branch,
    SaleEstimate_1.SaleEstimate,
    Customer_1.Customer,
    Contact_1.Contact,
    Document_1.Document,
    DocumentLink_1.DocumentLink,
    Vendor_1.Vendor,
    Bill_1.Bill,
    BillPayment_1.BillPayment,
    BillPaymentEntry_1.BillPaymentEntry,
    VendorCreditAppliedBill_1.VendorCreditAppliedBill,
    SaleInvoice_1.SaleInvoice,
    RecurringInvoice_1.RecurringInvoice,
    CreditNoteAppliedInvoice_1.CreditNoteAppliedInvoice,
    CreditNote_1.CreditNote,
    RefundCreditNote_1.RefundCreditNote,
    SaleReceipt_1.SaleReceipt,
    ManualJournal_1.ManualJournal,
    ManualJournalEntry_1.ManualJournalEntry,
    VendorCredit_1.VendorCredit,
    VendorCreditAppliedBill_1.VendorCreditAppliedBill,
    RefundVendorCredit_1.RefundVendorCredit,
    PaymentIntegration_model_1.PaymentIntegration,
    PaymentReceived_1.PaymentReceived,
    PaymentReceivedEntry_1.PaymentReceivedEntry,
    TenantUser_model_1.TenantUser,
    TrackingCategory_1.TrackingCategory,
    TrackingCategoryOption_1.TrackingCategoryOption,
    ManualJournalEntryTrackingCategory_1.ManualJournalEntryTrackingCategory,
    AccountTransactionTrackingCategory_1.AccountTransactionTrackingCategory,
];
function RegisterTenancyModel(model) {
    return nestjs_cls_1.ClsModule.forFeatureAsync({
        provide: model.name,
        inject: [TenancyDB_constants_1.TENANCY_DB_CONNECTION],
        global: true,
        useFactory: (tenantKnex) => () => {
            return model.bindKnex(tenantKnex());
        },
        strict: true,
        type: 'function',
    });
}
const modelProviders = models.map((model) => RegisterTenancyModel(model));
let TenancyModelsModule = class TenancyModelsModule {
};
exports.TenancyModelsModule = TenancyModelsModule;
exports.TenancyModelsModule = TenancyModelsModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        imports: [...modelProviders],
        exports: [...modelProviders],
    })
], TenancyModelsModule);
//# sourceMappingURL=Tenancy.module.js.map