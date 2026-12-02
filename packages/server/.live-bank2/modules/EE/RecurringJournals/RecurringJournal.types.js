"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ERRORS = exports.RecurringJournalFrequency = exports.RecurringJournalStatus = exports.RecurringJournalAction = exports.RECURRING_JOURNALS_PROCESS_TENANT_JOB = exports.RECURRING_JOURNALS_SCAN_JOB = exports.RECURRING_JOURNALS_QUEUE = void 0;
exports.RECURRING_JOURNALS_QUEUE = 'recurring-journals';
exports.RECURRING_JOURNALS_SCAN_JOB = 'scan-recurring-journals';
exports.RECURRING_JOURNALS_PROCESS_TENANT_JOB = 'process-tenant-recurring-journals';
var Roles_types_1 = require("../../Roles/Roles.types");
Object.defineProperty(exports, "RecurringJournalAction", { enumerable: true, get: function () { return Roles_types_1.RecurringJournalAction; } });
var RecurringJournalStatus;
(function (RecurringJournalStatus) {
    RecurringJournalStatus["Active"] = "active";
    RecurringJournalStatus["Paused"] = "paused";
    RecurringJournalStatus["Completed"] = "completed";
})(RecurringJournalStatus || (exports.RecurringJournalStatus = RecurringJournalStatus = {}));
var recurrence_1 = require("../../../utils/recurrence");
Object.defineProperty(exports, "RecurringJournalFrequency", { enumerable: true, get: function () { return recurrence_1.RecurrenceFrequency; } });
exports.ERRORS = {
    RECURRING_JOURNAL_NOT_FOUND: 'RECURRING_JOURNAL_NOT_FOUND',
    RECURRING_JOURNAL_PROFILE_NAME_REQUIRED: 'RECURRING_JOURNAL_PROFILE_NAME_REQUIRED',
    RECURRING_JOURNAL_START_DATE_REQUIRED: 'RECURRING_JOURNAL_START_DATE_REQUIRED',
    RECURRING_JOURNAL_END_DATE_INVALID: 'RECURRING_JOURNAL_END_DATE_INVALID',
    RECURRING_JOURNAL_ALREADY_COMPLETED: 'RECURRING_JOURNAL_ALREADY_COMPLETED',
    RECURRING_JOURNAL_ALREADY_PAUSED: 'RECURRING_JOURNAL_ALREADY_PAUSED',
    RECURRING_JOURNAL_NOT_PAUSED: 'RECURRING_JOURNAL_NOT_PAUSED',
    RECURRING_JOURNAL_END_CONDITION_REACHED: 'RECURRING_JOURNAL_END_CONDITION_REACHED',
    RECURRING_JOURNAL_AUTO_INCREMENT_REQUIRED: 'RECURRING_JOURNAL_AUTO_INCREMENT_REQUIRED',
    RECURRING_JOURNAL_FEATURE_NOT_ENABLED: 'RECURRING_JOURNAL_FEATURE_NOT_ENABLED',
};
//# sourceMappingURL=RecurringJournal.types.js.map