"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HtmlTableCustomCss = exports.ROW_TYPE = void 0;
var ROW_TYPE;
(function (ROW_TYPE) {
    ROW_TYPE["ITEM"] = "ITEM";
    ROW_TYPE["TOTAL"] = "TOTAL";
})(ROW_TYPE || (exports.ROW_TYPE = ROW_TYPE = {}));
exports.HtmlTableCustomCss = `
table tr.row-type--total td {
  border-top: 1px solid #bbb;
  border-bottom: 3px double #000;
  font-weight: 600;
}
table .column--item_name{
  width: 300px;
}
table .column--average_price,
table .column--sold_quantity,
table .column--sold_amount,
table .cell--average_price,
table .cell--sold_quantity,
table .cell--sold_amount{
  text-align: right;
}
`;
//# sourceMappingURL=constants.js.map