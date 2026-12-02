"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HtmlTableCustomCss = exports.IROW_TYPE = void 0;
var IROW_TYPE;
(function (IROW_TYPE) {
    IROW_TYPE["ACCOUNT"] = "ACCOUNT";
    IROW_TYPE["TOTAL"] = "TOTAL";
})(IROW_TYPE || (exports.IROW_TYPE = IROW_TYPE = {}));
exports.HtmlTableCustomCss = `
table tr.row-type--total td{
  border-top: 1px solid #bbb;
  font-weight: 600;
  border-bottom: 3px double #000;
}

table .column--account {
  width: 400px;
}

table .column--debit,
table .column--credit,
table .column--total,
table .cell--debit,
table .cell--credit,
table .cell--total{
  text-align: right;
}
`;
//# sourceMappingURL=_constants.js.map