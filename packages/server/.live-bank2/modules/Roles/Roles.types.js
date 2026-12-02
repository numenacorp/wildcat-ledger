"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AbilitySubject = exports.RecurringJournalAction = exports.RoleAction = exports.createAbility = exports.subjects = exports.actions = void 0;
const ability_1 = require("@casl/ability");
exports.actions = [
    'manage',
    'create',
    'read',
    'update',
    'delete',
];
exports.subjects = ['Article', 'all'];
const createAbility = (rules) => new ability_1.Ability(rules);
exports.createAbility = createAbility;
var RoleAction;
(function (RoleAction) {
    RoleAction["View"] = "View";
    RoleAction["Create"] = "Create";
    RoleAction["Edit"] = "Edit";
    RoleAction["Delete"] = "Delete";
})(RoleAction || (exports.RoleAction = RoleAction = {}));
var RecurringJournalAction;
(function (RecurringJournalAction) {
    RecurringJournalAction["View"] = "View";
    RecurringJournalAction["Create"] = "Create";
    RecurringJournalAction["Edit"] = "Edit";
    RecurringJournalAction["Delete"] = "Delete";
})(RecurringJournalAction || (exports.RecurringJournalAction = RecurringJournalAction = {}));
var AbilitySubject;
(function (AbilitySubject) {
    AbilitySubject["Item"] = "Item";
    AbilitySubject["InventoryAdjustment"] = "InventoryAdjustment";
    AbilitySubject["Report"] = "Report";
    AbilitySubject["Account"] = "Account";
    AbilitySubject["SaleInvoice"] = "SaleInvoice";
    AbilitySubject["RecurringInvoice"] = "RecurringInvoice";
    AbilitySubject["RecurringJournal"] = "RecurringJournal";
    AbilitySubject["SaleEstimate"] = "SaleEstimate";
    AbilitySubject["SaleReceipt"] = "SaleReceipt";
    AbilitySubject["PaymentReceive"] = "PaymentReceive";
    AbilitySubject["Bill"] = "Bill";
    AbilitySubject["PaymentMade"] = "PaymentMade";
    AbilitySubject["Expense"] = "Expense";
    AbilitySubject["Customer"] = "Customer";
    AbilitySubject["Vendor"] = "Vendor";
    AbilitySubject["Cashflow"] = "Cashflow";
    AbilitySubject["ManualJournal"] = "ManualJournal";
    AbilitySubject["Preferences"] = "Preferences";
    AbilitySubject["CreditNote"] = "CreditNote";
    AbilitySubject["VendorCredit"] = "VendorCredit";
    AbilitySubject["Project"] = "Project";
    AbilitySubject["TaxRate"] = "TaxRate";
    AbilitySubject["Webhook"] = "Webhook";
    AbilitySubject["AuditLog"] = "AuditLog";
    AbilitySubject["Role"] = "Role";
    AbilitySubject["Warehouse"] = "Warehouse";
    AbilitySubject["Branch"] = "Branch";
    AbilitySubject["Attachment"] = "Attachment";
})(AbilitySubject || (exports.AbilitySubject = AbilitySubject = {}));
//# sourceMappingURL=Roles.types.js.map