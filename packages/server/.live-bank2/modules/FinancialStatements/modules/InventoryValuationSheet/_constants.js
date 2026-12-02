"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getInventoryValuationDefaultQuery = exports.HtmlTableCustomCss = exports.ROW_TYPE = void 0;
const moment = require("moment");
var ROW_TYPE;
(function (ROW_TYPE) {
    ROW_TYPE["ITEM"] = "ITEM";
    ROW_TYPE["TOTAL"] = "TOTAL";
})(ROW_TYPE || (exports.ROW_TYPE = ROW_TYPE = {}));
exports.HtmlTableCustomCss = `
table tr.row-type--total td {
  border-top: 1px solid #bbb;
  font-weight: 600;
  border-bottom: 3px double #000;
}
`;
const getInventoryValuationDefaultQuery = () => {
    return {
        asDate: moment().format('YYYY-MM-DD'),
        itemsIds: [],
        numberFormat: {
            precision: 2,
            divideOn1000: false,
            showZero: false,
            formatMoney: 'always',
            negativeFormat: 'mines',
        },
        noneTransactions: true,
        noneZero: false,
        onlyActive: false,
        warehousesIds: [],
        branchesIds: [],
    };
};
exports.getInventoryValuationDefaultQuery = getInventoryValuationDefaultQuery;
//# sourceMappingURL=_constants.js.map