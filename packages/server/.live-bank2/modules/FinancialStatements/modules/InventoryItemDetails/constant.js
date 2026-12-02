"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.INodeTypes = exports.MAP_CONFIG = exports.getInventoryItemDetailsDefaultQuery = exports.HtmlTableCustomCss = void 0;
const moment = require("moment");
exports.HtmlTableCustomCss = `
table tr.row-type--item td, 
table tr.row-type--opening-entry td,
table tr.row-type--closing-entry td{
  font-weight: 500;
}
`;
const getInventoryItemDetailsDefaultQuery = () => {
    return {
        fromDate: moment().startOf('month').format('YYYY-MM-DD'),
        toDate: moment().format('YYYY-MM-DD'),
        itemsIds: [],
        numberFormat: {
            precision: 2,
            divideOn1000: false,
            showZero: false,
            formatMoney: 'total',
            negativeFormat: 'mines',
        },
        noneTransactions: false,
        branchesIds: [],
        warehousesIds: [],
    };
};
exports.getInventoryItemDetailsDefaultQuery = getInventoryItemDetailsDefaultQuery;
exports.MAP_CONFIG = { childrenPath: 'children', pathFormat: 'array' };
var INodeTypes;
(function (INodeTypes) {
    INodeTypes["ITEM"] = "item";
    INodeTypes["TRANSACTION"] = "transaction";
    INodeTypes["OPENING_ENTRY"] = "OPENING_ENTRY";
    INodeTypes["CLOSING_ENTRY"] = "CLOSING_ENTRY";
})(INodeTypes || (exports.INodeTypes = INodeTypes = {}));
//# sourceMappingURL=constant.js.map