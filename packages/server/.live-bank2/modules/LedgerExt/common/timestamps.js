"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toPlainDate = toPlainDate;
exports.previousDay = previousDay;
exports.toInstant = toInstant;
exports.today = today;
const moment = require("moment-timezone");
const ServiceError_1 = require("../../Items/ServiceError");
const LedgerExt_constants_1 = require("../LedgerExt.constants");
const PLAIN_DATE = /^\d{4}-\d{2}-\d{2}$/;
function toPlainDate(value) {
    if (typeof value !== 'string' ||
        !PLAIN_DATE.test(value) ||
        !moment.utc(value, 'YYYY-MM-DD', true).isValid()) {
        throw new ServiceError_1.ServiceError(LedgerExt_constants_1.ERRORS.DATE_NOT_PLAIN, 'A date must be a plain date, written YYYY-MM-DD, with no time.', { value: typeof value === 'string' ? value : null });
    }
    return value;
}
function previousDay(day) {
    return moment
        .utc(day, 'YYYY-MM-DD', true)
        .subtract(1, 'day')
        .format('YYYY-MM-DD');
}
function toInstant(value) {
    const parsed = moment.utc(value, moment.ISO_8601, true);
    if (!parsed.isValid()) {
        throw new ServiceError_1.ServiceError(LedgerExt_constants_1.ERRORS.INVALID_TIMESTAMP, 'The timestamp must be an ISO-8601 date or date-time.');
    }
    return parsed.toISOString();
}
function today(timezone, now = new Date()) {
    return moment.tz(now, timezone).format('YYYY-MM-DD');
}
//# sourceMappingURL=timestamps.js.map