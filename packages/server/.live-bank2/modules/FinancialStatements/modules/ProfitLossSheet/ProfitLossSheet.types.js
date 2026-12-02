"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfitLossSheetRowType = exports.ProfitLossNodeType = exports.ProfitLossAggregateNodeId = void 0;
var ProfitLossAggregateNodeId;
(function (ProfitLossAggregateNodeId) {
    ProfitLossAggregateNodeId["INCOME"] = "INCOME";
    ProfitLossAggregateNodeId["COS"] = "COST_OF_SALES";
    ProfitLossAggregateNodeId["GROSS_PROFIT"] = "GROSS_PROFIT";
    ProfitLossAggregateNodeId["EXPENSES"] = "EXPENSES";
    ProfitLossAggregateNodeId["OTHER_INCOME"] = "OTHER_INCOME";
    ProfitLossAggregateNodeId["OTHER_EXPENSES"] = "OTHER_EXPENSES";
    ProfitLossAggregateNodeId["OPERATING_PROFIT"] = "OPERATING_PROFIT";
    ProfitLossAggregateNodeId["NET_OTHER_INCOME"] = "NET_OTHER_INCOME";
    ProfitLossAggregateNodeId["NET_INCOME"] = "NET_INCOME";
    ProfitLossAggregateNodeId["NET_OPERATING_INCOME"] = "NET_OPERATING_INCOME";
})(ProfitLossAggregateNodeId || (exports.ProfitLossAggregateNodeId = ProfitLossAggregateNodeId = {}));
var ProfitLossNodeType;
(function (ProfitLossNodeType) {
    ProfitLossNodeType["EQUATION"] = "EQUATION";
    ProfitLossNodeType["ACCOUNTS"] = "ACCOUNTS";
    ProfitLossNodeType["ACCOUNT"] = "ACCOUNT";
    ProfitLossNodeType["AGGREGATE"] = "AGGREGATE";
})(ProfitLossNodeType || (exports.ProfitLossNodeType = ProfitLossNodeType = {}));
var ProfitLossSheetRowType;
(function (ProfitLossSheetRowType) {
    ProfitLossSheetRowType["AGGREGATE"] = "AGGREGATE";
    ProfitLossSheetRowType["ACCOUNTS"] = "ACCOUNTS";
    ProfitLossSheetRowType["ACCOUNT"] = "ACCOUNT";
    ProfitLossSheetRowType["TOTAL"] = "TOTAL";
})(ProfitLossSheetRowType || (exports.ProfitLossSheetRowType = ProfitLossSheetRowType = {}));
//# sourceMappingURL=ProfitLossSheet.types.js.map