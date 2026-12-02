"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dateRangeFromToCollection = exports.dateRangeCollection = void 0;
const moment = require("moment");
const dateRangeCollection = (fromDate, toDate, addType = 'day', increment = 1) => {
    const collection = [];
    const momentFromDate = moment(fromDate);
    let dateFormat = '';
    switch (addType) {
        case 'day':
        default:
            dateFormat = 'YYYY-MM-DD';
            break;
        case 'month':
        case 'quarter':
            dateFormat = 'YYYY-MM';
            break;
        case 'year':
            dateFormat = 'YYYY';
            break;
    }
    for (let i = momentFromDate; i.isBefore(toDate, addType) || i.isSame(toDate, addType); i.add(increment, `${addType}s`)) {
        collection.push(i.endOf(addType).format(dateFormat));
    }
    return collection;
};
exports.dateRangeCollection = dateRangeCollection;
const dateRangeFromToCollection = (fromDate, toDate, addType = 'day', increment = 1) => {
    const collection = [];
    const momentFromDate = moment(fromDate);
    const dateFormat = 'YYYY-MM-DD';
    for (let i = momentFromDate; i.isBefore(toDate, addType) || i.isSame(toDate, addType); i.add(increment, `${addType}s`)) {
        collection.push({
            fromDate: i.startOf(addType).format(dateFormat),
            toDate: i.endOf(addType).format(dateFormat),
        });
    }
    return collection;
};
exports.dateRangeFromToCollection = dateRangeFromToCollection;
//# sourceMappingURL=date-range-collection.js.map