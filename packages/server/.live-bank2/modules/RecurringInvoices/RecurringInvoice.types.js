"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ERRORS = exports.RECURRING_INVOICE_REFERENCE_TYPE = exports.RecurringInvoiceDeliveryMode = exports.RecurringInvoiceFrequency = exports.RecurringInvoiceStatus = exports.RecurringInvoiceAction = exports.RECURRING_INVOICES_PROCESS_TENANT_JOB = exports.RECURRING_INVOICES_SCAN_JOB = exports.RECURRING_INVOICES_QUEUE = void 0;
exports.RECURRING_INVOICES_QUEUE = 'recurring-invoices';
exports.RECURRING_INVOICES_SCAN_JOB = 'scan-recurring-invoices';
exports.RECURRING_INVOICES_PROCESS_TENANT_JOB = 'process-tenant-recurring-invoices';
var RecurringInvoiceAction;
(function (RecurringInvoiceAction) {
    RecurringInvoiceAction["View"] = "View";
    RecurringInvoiceAction["Create"] = "Create";
    RecurringInvoiceAction["Edit"] = "Edit";
    RecurringInvoiceAction["Delete"] = "Delete";
})(RecurringInvoiceAction || (exports.RecurringInvoiceAction = RecurringInvoiceAction = {}));
var RecurringInvoiceStatus;
(function (RecurringInvoiceStatus) {
    RecurringInvoiceStatus["Active"] = "active";
    RecurringInvoiceStatus["Paused"] = "paused";
    RecurringInvoiceStatus["Completed"] = "completed";
})(RecurringInvoiceStatus || (exports.RecurringInvoiceStatus = RecurringInvoiceStatus = {}));
var recurrence_1 = require("../../utils/recurrence");
Object.defineProperty(exports, "RecurringInvoiceFrequency", { enumerable: true, get: function () { return recurrence_1.RecurrenceFrequency; } });
var RecurringInvoiceDeliveryMode;
(function (RecurringInvoiceDeliveryMode) {
    RecurringInvoiceDeliveryMode["Draft"] = "draft";
    RecurringInvoiceDeliveryMode["Email"] = "email";
})(RecurringInvoiceDeliveryMode || (exports.RecurringInvoiceDeliveryMode = RecurringInvoiceDeliveryMode = {}));
exports.RECURRING_INVOICE_REFERENCE_TYPE = 'RecurringInvoice';
exports.ERRORS = {
    RECURRING_INVOICE_NOT_FOUND: 'RECURRING_INVOICE_NOT_FOUND',
    RECURRING_INVOICE_PROFILE_NAME_REQUIRED: 'RECURRING_INVOICE_PROFILE_NAME_REQUIRED',
    RECURRING_INVOICE_START_DATE_REQUIRED: 'RECURRING_INVOICE_START_DATE_REQUIRED',
    RECURRING_INVOICE_END_DATE_INVALID: 'RECURRING_INVOICE_END_DATE_INVALID',
    RECURRING_INVOICE_ALREADY_COMPLETED: 'RECURRING_INVOICE_ALREADY_COMPLETED',
    RECURRING_INVOICE_ALREADY_PAUSED: 'RECURRING_INVOICE_ALREADY_PAUSED',
    RECURRING_INVOICE_NOT_PAUSED: 'RECURRING_INVOICE_NOT_PAUSED',
    RECURRING_INVOICE_CUSTOMER_EMAIL_REQUIRED: 'RECURRING_INVOICE_CUSTOMER_EMAIL_REQUIRED',
    RECURRING_INVOICE_END_CONDITION_REACHED: 'RECURRING_INVOICE_END_CONDITION_REACHED',
    RECURRING_INVOICE_OCCURRENCE_ALREADY_EXISTS: 'RECURRING_INVOICE_OCCURRENCE_ALREADY_EXISTS',
    RECURRING_INVOICE_AUTO_INCREMENT_REQUIRED: 'RECURRING_INVOICE_AUTO_INCREMENT_REQUIRED',
};
//# sourceMappingURL=RecurringInvoice.types.js.map