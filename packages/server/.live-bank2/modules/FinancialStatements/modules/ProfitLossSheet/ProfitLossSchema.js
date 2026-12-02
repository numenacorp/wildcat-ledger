"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProfitLossSheetSchema = exports.ProfitLossShema = void 0;
const function_1 = require("fp-ts/function");
const ProfitLossSheet_types_1 = require("./ProfitLossSheet.types");
const accounts_1 = require("../../../../constants/accounts");
const FinancialSchema_1 = require("../../common/FinancialSchema");
const ProfitLossShema = (Base) => class extends (0, function_1.flow)(FinancialSchema_1.FinancialSchema)(Base) {
    constructor() {
        super(...arguments);
        this.getSchema = () => {
            return (0, exports.getProfitLossSheetSchema)();
        };
    }
};
exports.ProfitLossShema = ProfitLossShema;
const getProfitLossSheetSchema = () => [
    {
        id: ProfitLossSheet_types_1.ProfitLossAggregateNodeId.INCOME,
        name: 'profit_loss_sheet.income',
        nodeType: ProfitLossSheet_types_1.ProfitLossNodeType.ACCOUNTS,
        accountsTypes: [accounts_1.ACCOUNT_TYPE.INCOME],
        alwaysShow: true,
    },
    {
        id: ProfitLossSheet_types_1.ProfitLossAggregateNodeId.COS,
        name: 'profit_loss_sheet.cost_of_sales',
        nodeType: ProfitLossSheet_types_1.ProfitLossNodeType.ACCOUNTS,
        accountsTypes: [accounts_1.ACCOUNT_TYPE.COST_OF_GOODS_SOLD],
    },
    {
        id: ProfitLossSheet_types_1.ProfitLossAggregateNodeId.GROSS_PROFIT,
        name: 'profit_loss_sheet.gross_profit',
        nodeType: ProfitLossSheet_types_1.ProfitLossNodeType.EQUATION,
        equation: `${ProfitLossSheet_types_1.ProfitLossAggregateNodeId.INCOME} - ${ProfitLossSheet_types_1.ProfitLossAggregateNodeId.COS}`,
    },
    {
        id: ProfitLossSheet_types_1.ProfitLossAggregateNodeId.EXPENSES,
        name: 'profit_loss_sheet.expenses',
        nodeType: ProfitLossSheet_types_1.ProfitLossNodeType.ACCOUNTS,
        accountsTypes: [accounts_1.ACCOUNT_TYPE.EXPENSE],
        alwaysShow: true,
    },
    {
        id: ProfitLossSheet_types_1.ProfitLossAggregateNodeId.NET_OPERATING_INCOME,
        name: 'profit_loss_sheet.net_operating_income',
        nodeType: ProfitLossSheet_types_1.ProfitLossNodeType.EQUATION,
        equation: `${ProfitLossSheet_types_1.ProfitLossAggregateNodeId.GROSS_PROFIT} - ${ProfitLossSheet_types_1.ProfitLossAggregateNodeId.EXPENSES}`,
    },
    {
        id: ProfitLossSheet_types_1.ProfitLossAggregateNodeId.OTHER_INCOME,
        name: 'profit_loss_sheet.other_income',
        nodeType: ProfitLossSheet_types_1.ProfitLossNodeType.ACCOUNTS,
        accountsTypes: [accounts_1.ACCOUNT_TYPE.OTHER_INCOME],
    },
    {
        id: ProfitLossSheet_types_1.ProfitLossAggregateNodeId.OTHER_EXPENSES,
        name: 'profit_loss_sheet.other_expenses',
        nodeType: ProfitLossSheet_types_1.ProfitLossNodeType.ACCOUNTS,
        accountsTypes: [accounts_1.ACCOUNT_TYPE.OTHER_EXPENSE],
    },
    {
        id: ProfitLossSheet_types_1.ProfitLossAggregateNodeId.NET_INCOME,
        name: 'profit_loss_sheet.net_income',
        nodeType: ProfitLossSheet_types_1.ProfitLossNodeType.EQUATION,
        equation: `${ProfitLossSheet_types_1.ProfitLossAggregateNodeId.NET_OPERATING_INCOME} + ${ProfitLossSheet_types_1.ProfitLossAggregateNodeId.OTHER_INCOME} - ${ProfitLossSheet_types_1.ProfitLossAggregateNodeId.OTHER_EXPENSES}`,
    },
];
exports.getProfitLossSheetSchema = getProfitLossSheetSchema;
//# sourceMappingURL=ProfitLossSchema.js.map