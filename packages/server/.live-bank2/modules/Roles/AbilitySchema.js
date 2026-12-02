"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPermissionAbility = exports.getPermissionsSubject = exports.AbilitySchema = void 0;
const Item_1 = require("../../interfaces/Item");
const Report_types_1 = require("../FinancialStatements/types/Report.types");
const InventoryAdjustments_types_1 = require("../InventoryAdjutments/types/InventoryAdjustments.types");
const BankingTransactions_types_1 = require("../BankingTransactions/types/BankingTransactions.types");
const ManualJournals_types_1 = require("../ManualJournals/types/ManualJournals.types");
const Account_1 = require("../../interfaces/Account");
const VendorCredit_types_1 = require("../VendorCredit/types/VendorCredit.types");
const BillPayments_types_1 = require("../BillPayments/types/BillPayments.types");
const Expenses_types_1 = require("../Expenses/Expenses.types");
const Customers_types_1 = require("../Customers/types/Customers.types");
const SaleEstimates_types_1 = require("../SaleEstimates/types/SaleEstimates.types");
const SaleInvoice_types_1 = require("../SaleInvoices/SaleInvoice.types");
const RecurringInvoice_types_1 = require("../RecurringInvoices/RecurringInvoice.types");
const CreditNotes_types_1 = require("../CreditNotes/types/CreditNotes.types");
const SaleReceipts_types_1 = require("../SaleReceipts/types/SaleReceipts.types");
const Bills_types_1 = require("../Bills/Bills.types");
const Roles_types_1 = require("./Roles.types");
const PaymentReceived_types_1 = require("../PaymentReceived/types/PaymentReceived.types");
const Settings_types_1 = require("../Settings/Settings.types");
const AuditLogs_types_1 = require("../EE/AuditLogs/types/AuditLogs.types");
const Attachments_types_1 = require("../Attachments/Attachments.types");
const Warehouse_types_1 = require("../Warehouses/Warehouse.types");
exports.AbilitySchema = [
    {
        subject: Roles_types_1.AbilitySubject.Account,
        subjectLabel: 'ability.accounts',
        abilities: [
            { key: Account_1.AccountAction.VIEW, label: 'ability.view' },
            { key: Account_1.AccountAction.CREATE, label: 'ability.create' },
            { key: Account_1.AccountAction.EDIT, label: 'ability.edit' },
            { key: Account_1.AccountAction.DELETE, label: 'ability.delete' },
        ],
        extraAbilities: [
            {
                key: Account_1.AccountAction.TransactionsLocking,
                label: 'ability.transactions_locking',
            },
        ],
    },
    {
        subject: Roles_types_1.AbilitySubject.ManualJournal,
        subjectLabel: 'ability.manual_journal',
        abilities: [
            { key: ManualJournals_types_1.ManualJournalAction.View, label: 'ability.view' },
            { key: ManualJournals_types_1.ManualJournalAction.Create, label: 'ability.create' },
            { key: ManualJournals_types_1.ManualJournalAction.Edit, label: 'ability.edit' },
            { key: ManualJournals_types_1.ManualJournalAction.Delete, label: 'ability.delete' },
        ],
    },
    {
        subject: Roles_types_1.AbilitySubject.Cashflow,
        subjectLabel: 'ability.cashflow',
        abilities: [
            { key: BankingTransactions_types_1.CashflowAction.View, label: 'ability.view' },
            { key: BankingTransactions_types_1.CashflowAction.Create, label: 'ability.create' },
            { key: BankingTransactions_types_1.CashflowAction.Delete, label: 'ability.delete' },
        ],
    },
    {
        subject: Roles_types_1.AbilitySubject.Item,
        subjectLabel: 'ability.items',
        abilities: [
            { key: Item_1.ItemAction.VIEW, label: 'ability.view', default: true },
            { key: Item_1.ItemAction.CREATE, label: 'ability.create', default: true },
            { key: Item_1.ItemAction.EDIT, label: 'ability.edit', default: true },
            { key: Item_1.ItemAction.DELETE, label: 'ability.delete', default: true },
        ],
    },
    {
        subject: Roles_types_1.AbilitySubject.InventoryAdjustment,
        subjectLabel: 'ability.inventory_adjustment',
        abilities: [
            {
                key: InventoryAdjustments_types_1.InventoryAdjustmentAction.VIEW,
                label: 'ability.view',
                default: true,
            },
            {
                key: InventoryAdjustments_types_1.InventoryAdjustmentAction.CREATE,
                label: 'ability.create',
                default: true,
            },
            {
                key: InventoryAdjustments_types_1.InventoryAdjustmentAction.EDIT,
                label: 'ability.edit',
                default: true,
            },
            { key: InventoryAdjustments_types_1.InventoryAdjustmentAction.DELETE, label: 'ability.delete' },
        ],
    },
    {
        subject: Roles_types_1.AbilitySubject.Customer,
        subjectLabel: 'ability.customers',
        abilities: [
            { key: Customers_types_1.CustomerAction.View, label: 'ability.view', default: true },
            { key: Customers_types_1.CustomerAction.Create, label: 'ability.create', default: true },
            { key: Customers_types_1.CustomerAction.Edit, label: 'ability.edit', default: true },
            { key: Customers_types_1.CustomerAction.Delete, label: 'ability.delete', default: true },
        ],
    },
    {
        subject: Roles_types_1.AbilitySubject.Vendor,
        subjectLabel: 'ability.vendors',
        abilities: [
            { key: Customers_types_1.VendorAction.View, label: 'ability.view', default: true },
            { key: Customers_types_1.VendorAction.Create, label: 'ability.create', default: true },
            { key: Customers_types_1.VendorAction.Edit, label: 'ability.edit', default: true },
            { key: Customers_types_1.VendorAction.Delete, label: 'ability.delete', default: true },
        ],
    },
    {
        subject: Roles_types_1.AbilitySubject.SaleEstimate,
        subjectLabel: 'ability.sale_estimates',
        abilities: [
            { key: SaleEstimates_types_1.SaleEstimateAction.View, label: 'ability.view', default: true },
            {
                key: SaleEstimates_types_1.SaleEstimateAction.Create,
                label: 'ability.create',
                default: true,
            },
            { key: SaleEstimates_types_1.SaleEstimateAction.Edit, label: 'ability.edit', default: true },
            {
                key: SaleEstimates_types_1.SaleEstimateAction.Delete,
                label: 'ability.delete',
                default: true,
            },
        ],
    },
    {
        subject: Roles_types_1.AbilitySubject.SaleInvoice,
        subjectLabel: 'ability.sale_invoices',
        abilities: [
            { key: SaleInvoice_types_1.SaleInvoiceAction.View, label: 'ability.view', default: true },
            { key: SaleInvoice_types_1.SaleInvoiceAction.Create, label: 'ability.create', default: true },
            { key: SaleInvoice_types_1.SaleInvoiceAction.Edit, label: 'ability.edit', default: true },
            { key: SaleInvoice_types_1.SaleInvoiceAction.Delete, label: 'ability.delete', default: true },
        ],
        extraAbilities: [{ key: 'bad-debt', label: 'Due amount to bad debit' }],
    },
    {
        subject: Roles_types_1.AbilitySubject.RecurringInvoice,
        subjectLabel: 'ability.recurring_invoices',
        abilities: [
            {
                key: RecurringInvoice_types_1.RecurringInvoiceAction.View,
                label: 'ability.view',
                default: true,
            },
            {
                key: RecurringInvoice_types_1.RecurringInvoiceAction.Create,
                label: 'ability.create',
                default: true,
            },
            {
                key: RecurringInvoice_types_1.RecurringInvoiceAction.Edit,
                label: 'ability.edit',
                default: true,
            },
            {
                key: RecurringInvoice_types_1.RecurringInvoiceAction.Delete,
                label: 'ability.delete',
                default: true,
            },
        ],
    },
    {
        subject: Roles_types_1.AbilitySubject.RecurringJournal,
        subjectLabel: 'ability.recurring_journals',
        abilities: [
            {
                key: Roles_types_1.RecurringJournalAction.View,
                label: 'ability.view',
                default: true,
            },
            {
                key: Roles_types_1.RecurringJournalAction.Create,
                label: 'ability.create',
                default: true,
            },
            {
                key: Roles_types_1.RecurringJournalAction.Edit,
                label: 'ability.edit',
                default: true,
            },
            {
                key: Roles_types_1.RecurringJournalAction.Delete,
                label: 'ability.delete',
                default: true,
            },
        ],
    },
    {
        subject: Roles_types_1.AbilitySubject.SaleReceipt,
        subjectLabel: 'ability.sale_receipts',
        abilities: [
            { key: SaleReceipts_types_1.SaleReceiptAction.View, label: 'ability.view', default: true },
            { key: SaleReceipts_types_1.SaleReceiptAction.Create, label: 'ability.create', default: true },
            { key: SaleReceipts_types_1.SaleReceiptAction.Edit, label: 'ability.edit', default: true },
            { key: SaleReceipts_types_1.SaleReceiptAction.Delete, label: 'ability.delete', default: true },
        ],
    },
    {
        subject: Roles_types_1.AbilitySubject.CreditNote,
        subjectLabel: 'ability.credit_note',
        abilities: [
            { key: CreditNotes_types_1.CreditNoteAction.View, label: 'ability.view', default: true },
            { key: CreditNotes_types_1.CreditNoteAction.Create, label: 'ability.create', default: true },
            { key: CreditNotes_types_1.CreditNoteAction.Edit, label: 'ability.edit', default: true },
            { key: CreditNotes_types_1.CreditNoteAction.Delete, label: 'ability.delete', default: true },
            { key: CreditNotes_types_1.CreditNoteAction.Refund, label: 'ability.refund', default: true },
        ],
    },
    {
        subject: Roles_types_1.AbilitySubject.PaymentReceive,
        subjectLabel: 'ability.payments_receive',
        abilities: [
            { key: PaymentReceived_types_1.PaymentReceiveAction.View, label: 'ability.view', default: true },
            {
                key: PaymentReceived_types_1.PaymentReceiveAction.Create,
                label: 'ability.create',
                default: true,
            },
            { key: PaymentReceived_types_1.PaymentReceiveAction.Edit, label: 'ability.edit', default: true },
            {
                key: PaymentReceived_types_1.PaymentReceiveAction.Delete,
                label: 'ability.delete',
                default: true,
            },
        ],
    },
    {
        subject: Roles_types_1.AbilitySubject.Bill,
        subjectLabel: 'ability.purchase_invoices',
        abilities: [
            { key: Bills_types_1.BillAction.View, label: 'ability.view', default: true },
            { key: Bills_types_1.BillAction.Create, label: 'ability.create', default: true },
            { key: Bills_types_1.BillAction.Edit, label: 'ability.edit', default: true },
            { key: Bills_types_1.BillAction.Delete, label: 'ability.delete', default: true },
        ],
    },
    {
        subject: Roles_types_1.AbilitySubject.VendorCredit,
        subjectLabel: 'ability.vendor_credit',
        abilities: [
            { key: VendorCredit_types_1.VendorCreditAction.View, label: 'ability.view', default: true },
            {
                key: VendorCredit_types_1.VendorCreditAction.Create,
                label: 'ability.create',
                default: true,
            },
            { key: VendorCredit_types_1.VendorCreditAction.Edit, label: 'ability.edit', default: true },
            {
                key: VendorCredit_types_1.VendorCreditAction.Delete,
                label: 'ability.delete',
                default: true,
            },
            {
                key: VendorCredit_types_1.VendorCreditAction.Refund,
                label: 'ability.refund',
                default: true,
            },
        ],
    },
    {
        subject: Roles_types_1.AbilitySubject.PaymentMade,
        subjectLabel: 'ability.payments_made',
        abilities: [
            { key: BillPayments_types_1.IPaymentMadeAction.View, label: 'ability.view', default: true },
            {
                key: BillPayments_types_1.IPaymentMadeAction.Create,
                label: 'ability.create',
                default: true,
            },
            { key: BillPayments_types_1.IPaymentMadeAction.Edit, label: 'ability.edit', default: true },
            {
                key: BillPayments_types_1.IPaymentMadeAction.Delete,
                label: 'ability.delete',
                default: true,
            },
        ],
    },
    {
        subject: Roles_types_1.AbilitySubject.Expense,
        subjectLabel: 'ability.expenses',
        abilities: [
            { key: Expenses_types_1.ExpenseAction.View, label: 'ability.view', default: true },
            { key: Expenses_types_1.ExpenseAction.Create, label: 'ability.create', default: true },
            { key: Expenses_types_1.ExpenseAction.Edit, label: 'ability.edit', default: true },
            { key: Expenses_types_1.ExpenseAction.Delete, label: 'ability.delete', default: true },
        ],
    },
    {
        subject: Roles_types_1.AbilitySubject.Report,
        subjectLabel: 'ability.all_reports',
        extraAbilities: [
            {
                key: Report_types_1.ReportsAction.READ_BALANCE_SHEET,
                label: 'ability.balance_sheet_report',
            },
            {
                key: Report_types_1.ReportsAction.READ_TRIAL_BALANCE_SHEET,
                label: 'ability.trial_balance_sheet_report',
            },
            {
                key: Report_types_1.ReportsAction.READ_PROFIT_LOSS,
                label: 'ability.profit_loss_sheet',
            },
            { key: Report_types_1.ReportsAction.READ_JOURNAL, label: 'ability.journal' },
            {
                key: Report_types_1.ReportsAction.READ_GENERAL_LEDGET,
                label: 'ability.general_ledger',
            },
            { key: Report_types_1.ReportsAction.READ_CASHFLOW, label: 'ability.cashflow_report' },
            {
                key: Report_types_1.ReportsAction.READ_AR_AGING_SUMMARY,
                label: 'ability.AR_aging_summary_report',
            },
            {
                key: Report_types_1.ReportsAction.READ_AP_AGING_SUMMARY,
                label: 'ability.AP_aging_summary_report',
            },
            {
                key: Report_types_1.ReportsAction.READ_PURCHASES_BY_ITEMS,
                label: 'ability.purchases_by_items',
            },
            {
                key: Report_types_1.ReportsAction.READ_SALES_BY_ITEMS,
                label: 'ability.sales_by_items_report',
            },
            {
                key: Report_types_1.ReportsAction.READ_CUSTOMERS_TRANSACTIONS,
                label: 'ability.customers_transactions_report',
            },
            {
                key: Report_types_1.ReportsAction.READ_VENDORS_TRANSACTIONS,
                label: 'ability.vendors_transactions_report',
            },
            {
                key: Report_types_1.ReportsAction.READ_CUSTOMERS_SUMMARY_BALANCE,
                label: 'ability.customers_summary_balance_report',
            },
            {
                key: Report_types_1.ReportsAction.READ_VENDORS_SUMMARY_BALANCE,
                label: 'ability.vendors_summary_balance_report',
            },
            {
                key: Report_types_1.ReportsAction.READ_INVENTORY_VALUATION_SUMMARY,
                label: 'ability.inventory_valuation_summary',
            },
            {
                key: Report_types_1.ReportsAction.READ_INVENTORY_SUMMARY,
                label: 'ability.inventory_summary',
            },
            {
                key: Report_types_1.ReportsAction.READ_INVENTORY_ITEM_DETAILS,
                label: 'ability.inventory_items_details',
            },
            {
                key: Report_types_1.ReportsAction.READ_CASHFLOW_ACCOUNT_TRANSACTION,
                label: 'ability.cashflow_account_transactions',
            },
            {
                key: Report_types_1.ReportsAction.READ_SALES_TAX_LIABILITY_SUMMARY,
                label: 'ability.sales_tax_liability_summary_report',
            },
        ],
    },
    {
        subject: Roles_types_1.AbilitySubject.Preferences,
        subjectLabel: 'ability.preferences',
        extraAbilities: [
            {
                key: Settings_types_1.PreferencesAction.Mutate,
                label: 'ability.mutate_system_preferences',
            },
        ],
    },
    {
        subject: Roles_types_1.AbilitySubject.AuditLog,
        subjectLabel: 'ability.audit_log',
        abilities: [{ key: AuditLogs_types_1.AuditLogAction.View, label: 'ability.view' }],
    },
    {
        subject: Roles_types_1.AbilitySubject.Attachment,
        subjectLabel: 'ability.attachments',
        abilities: [
            { key: Attachments_types_1.AttachmentAction.View, label: 'ability.view', default: true },
            { key: Attachments_types_1.AttachmentAction.Create, label: 'ability.create', default: true },
            { key: Attachments_types_1.AttachmentAction.Delete, label: 'ability.delete', default: true },
        ],
    },
    {
        subject: Roles_types_1.AbilitySubject.Role,
        subjectLabel: 'ability.roles',
        abilities: [
            { key: Roles_types_1.RoleAction.View, label: 'ability.view', default: false },
            { key: Roles_types_1.RoleAction.Create, label: 'ability.create', default: false },
            { key: Roles_types_1.RoleAction.Edit, label: 'ability.edit', default: false },
            { key: Roles_types_1.RoleAction.Delete, label: 'ability.delete', default: false },
        ],
    },
    {
        subject: Roles_types_1.AbilitySubject.Warehouse,
        subjectLabel: 'ability.warehouse_transfers',
        abilities: [
            {
                key: Warehouse_types_1.WarehouseTransferAction.VIEW,
                label: 'ability.view',
                default: true,
            },
            {
                key: Warehouse_types_1.WarehouseTransferAction.CREATE,
                label: 'ability.create',
                default: true,
            },
            {
                key: Warehouse_types_1.WarehouseTransferAction.EDIT,
                label: 'ability.edit',
                default: true,
            },
            {
                key: Warehouse_types_1.WarehouseTransferAction.DELETE,
                label: 'ability.delete',
                default: true,
            },
        ],
    },
];
const getPermissionsSubject = (key) => {
    return exports.AbilitySchema.find((subject) => subject.subject === key);
};
exports.getPermissionsSubject = getPermissionsSubject;
const getPermissionAbility = (subjectKey, abilityKey) => {
    const subject = (0, exports.getPermissionsSubject)(subjectKey);
    return subject?.abilities.find((ability) => ability.key === abilityKey);
};
exports.getPermissionAbility = getPermissionAbility;
//# sourceMappingURL=AbilitySchema.js.map