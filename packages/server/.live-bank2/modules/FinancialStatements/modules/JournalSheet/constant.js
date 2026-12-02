"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getJournalSheetDefaultQuery = exports.HtmlTableCustomCss = void 0;
const moment = require("moment");
exports.HtmlTableCustomCss = `
table tr.row-type--total td{
  font-weight: 600;
}
table tr td:not(:first-child) {
  border-left: 1px solid #ececec;
}
table tr:last-child td {
  border-bottom: 1px solid #ececec; 
}
table .cell--credit,
table .cell--debit,
table .column--credit,
table .column--debit{
  text-align: right;
}
`;
const getJournalSheetDefaultQuery = () => ({
    fromDate: moment().startOf('month').format('YYYY-MM-DD'),
    toDate: moment().format('YYYY-MM-DD'),
    fromRange: null,
    toRange: null,
    accountsIds: [],
    numberFormat: {
        precision: 2,
        divideOn1000: false,
        showZero: false,
        formatMoney: 'total',
        negativeFormat: 'mines',
    },
});
exports.getJournalSheetDefaultQuery = getJournalSheetDefaultQuery;
//# sourceMappingURL=constant.js.map