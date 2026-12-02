"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecurrenceFrequency = exports.RECURRENCE_DATE_FORMAT = void 0;
exports.getTodayDate = getTodayDate;
exports.addOccurrence = addOccurrence;
exports.getFirstOccurrenceOnOrAfter = getFirstOccurrenceOnOrAfter;
exports.isScheduleExhausted = isScheduleExhausted;
const moment = require("moment");
require("moment-timezone");
exports.RECURRENCE_DATE_FORMAT = 'YYYY-MM-DD';
var RecurrenceFrequency;
(function (RecurrenceFrequency) {
    RecurrenceFrequency["Day"] = "day";
    RecurrenceFrequency["Week"] = "week";
    RecurrenceFrequency["Month"] = "month";
    RecurrenceFrequency["Year"] = "year";
})(RecurrenceFrequency || (exports.RecurrenceFrequency = RecurrenceFrequency = {}));
function getTodayDate(timezone) {
    if (timezone) {
        return moment.tz(timezone).format(exports.RECURRENCE_DATE_FORMAT);
    }
    return moment().format(exports.RECURRENCE_DATE_FORMAT);
}
function addOccurrence(currentDate, startDate, frequency, interval) {
    const current = moment(currentDate, exports.RECURRENCE_DATE_FORMAT);
    const anchor = moment(startDate, exports.RECURRENCE_DATE_FORMAT);
    const safeInterval = Math.max(Number(interval) || 1, 1);
    switch (frequency) {
        case RecurrenceFrequency.Day:
            return current.add(safeInterval, 'day').format(exports.RECURRENCE_DATE_FORMAT);
        case RecurrenceFrequency.Week:
            return current.add(safeInterval, 'week').format(exports.RECURRENCE_DATE_FORMAT);
        case RecurrenceFrequency.Month: {
            const target = current
                .clone()
                .startOf('month')
                .add(safeInterval, 'month');
            const day = Math.min(anchor.date(), target.daysInMonth());
            return target.date(day).format(exports.RECURRENCE_DATE_FORMAT);
        }
        case RecurrenceFrequency.Year: {
            const target = current
                .clone()
                .startOf('year')
                .add(safeInterval, 'year')
                .month(anchor.month());
            const day = Math.min(anchor.date(), target.daysInMonth());
            return target.date(day).format(exports.RECURRENCE_DATE_FORMAT);
        }
        default:
            return current.add(safeInterval, 'day').format(exports.RECURRENCE_DATE_FORMAT);
    }
}
function getFirstOccurrenceOnOrAfter(startDate, fromDate, frequency, interval, endDate) {
    let occurrence = moment(startDate, exports.RECURRENCE_DATE_FORMAT).format(exports.RECURRENCE_DATE_FORMAT);
    if (endDate && occurrence > endDate) {
        return null;
    }
    if (occurrence >= fromDate) {
        return occurrence;
    }
    for (let index = 0; index < 10000; index++) {
        occurrence = addOccurrence(occurrence, startDate, frequency, interval);
        if (endDate && occurrence > endDate) {
            return null;
        }
        if (occurrence >= fromDate) {
            return occurrence;
        }
    }
    return null;
}
function isScheduleExhausted(schedule) {
    if (schedule.maxOccurrences != null &&
        schedule.occurrencesCount >= schedule.maxOccurrences) {
        return true;
    }
    if (schedule.endDate &&
        schedule.nextInvoiceDate &&
        schedule.nextInvoiceDate > schedule.endDate) {
        return true;
    }
    return false;
}
//# sourceMappingURL=recurrence.js.map