"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fiscalMonthName = exports.fiscalMonthOf = void 0;
exports.fiscalYearStart = fiscalYearStart;
const MONTHS = [
    'january',
    'february',
    'march',
    'april',
    'may',
    'june',
    'july',
    'august',
    'september',
    'october',
    'november',
    'december',
];
const fiscalMonthOf = (name) => {
    const at = MONTHS.indexOf(String(name ?? '').toLowerCase());
    return at === -1 ? 1 : at + 1;
};
exports.fiscalMonthOf = fiscalMonthOf;
const fiscalMonthName = (month) => MONTHS[month - 1];
exports.fiscalMonthName = fiscalMonthName;
function fiscalYearStart(day, firstMonth) {
    const year = Number(day.slice(0, 4));
    const month = Number(day.slice(5, 7));
    const startYear = month >= firstMonth ? year : year - 1;
    return `${String(startYear).padStart(4, '0')}-${String(firstMonth).padStart(2, '0')}-01`;
}
//# sourceMappingURL=fiscalYear.js.map