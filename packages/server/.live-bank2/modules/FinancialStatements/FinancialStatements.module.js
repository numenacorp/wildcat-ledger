"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FinancialStatementsModule = void 0;
const common_1 = require("@nestjs/common");
const PurchasesByItems_module_1 = require("./modules/PurchasesByItems/PurchasesByItems.module");
const CustomerBalanceSummary_module_1 = require("./modules/CustomerBalanceSummary/CustomerBalanceSummary.module");
const SalesByItems_module_1 = require("./modules/SalesByItems/SalesByItems.module");
const GeneralLedger_module_1 = require("./modules/GeneralLedger/GeneralLedger.module");
const TrialBalanceSheet_module_1 = require("./modules/TrialBalanceSheet/TrialBalanceSheet.module");
const TransactionsByVendor_module_1 = require("./modules/TransactionsByVendor/TransactionsByVendor.module");
const TransactionsByCustomer_module_1 = require("./modules/TransactionsByCustomer/TransactionsByCustomer.module");
const TransactionByReference_module_1 = require("./modules/TransactionsByReference/TransactionByReference.module");
const ARAgingSummary_module_1 = require("./modules/ARAgingSummary/ARAgingSummary.module");
const APAgingSummary_module_1 = require("./modules/APAgingSummary/APAgingSummary.module");
const InventoryItemDetails_module_1 = require("./modules/InventoryItemDetails/InventoryItemDetails.module");
const InventoryValuationSheet_module_1 = require("./modules/InventoryValuationSheet/InventoryValuationSheet.module");
const InventorySummary_module_1 = require("./modules/InventorySummary/InventorySummary.module");
const SalesTaxLiability_module_1 = require("./modules/SalesTaxLiabilitySummary/SalesTaxLiability.module");
const JournalSheet_module_1 = require("./modules/JournalSheet/JournalSheet.module");
const ProfitLossSheet_module_1 = require("./modules/ProfitLossSheet/ProfitLossSheet.module");
const CashflowStatement_module_1 = require("./modules/CashFlowStatement/CashflowStatement.module");
const VendorBalanceSummary_module_1 = require("./modules/VendorBalanceSummary/VendorBalanceSummary.module");
const BalanceSheet_module_1 = require("./modules/BalanceSheet/BalanceSheet.module");
let FinancialStatementsModule = class FinancialStatementsModule {
};
exports.FinancialStatementsModule = FinancialStatementsModule;
exports.FinancialStatementsModule = FinancialStatementsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            BalanceSheet_module_1.BalanceSheetModule,
            PurchasesByItems_module_1.PurchasesByItemsModule,
            CustomerBalanceSummary_module_1.CustomerBalanceSummaryModule,
            VendorBalanceSummary_module_1.VendorBalanceSummaryModule,
            SalesByItems_module_1.SalesByItemsModule,
            GeneralLedger_module_1.GeneralLedgerModule,
            TrialBalanceSheet_module_1.TrialBalanceSheetModule,
            TransactionsByVendor_module_1.TransactionsByVendorModule,
            TransactionsByCustomer_module_1.TransactionsByCustomerModule,
            TransactionByReference_module_1.TransactionsByReferenceModule,
            ARAgingSummary_module_1.ARAgingSummaryModule,
            APAgingSummary_module_1.APAgingSummaryModule,
            InventoryItemDetails_module_1.InventoryItemDetailsModule,
            InventoryValuationSheet_module_1.InventoryValuationSheetModule,
            InventorySummary_module_1.InventorySummaryModule,
            SalesTaxLiability_module_1.SalesTaxLiabilityModule,
            JournalSheet_module_1.JournalSheetModule,
            ProfitLossSheet_module_1.ProfitLossSheetModule,
            CashflowStatement_module_1.CashflowStatementModule,
        ],
    })
], FinancialStatementsModule);
//# sourceMappingURL=FinancialStatements.module.js.map