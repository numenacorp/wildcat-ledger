"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventTrackerModule = void 0;
const common_1 = require("@nestjs/common");
const SaleInvoicesEventsTracker_1 = require("./events/SaleInvoicesEventsTracker");
const SaleEstimateEventsTracker_1 = require("./events/SaleEstimateEventsTracker");
const PaymentMadeEventsTracker_1 = require("./events/PaymentMadeEventsTracker");
const PaymentReceivedEventsTracker_1 = require("./events/PaymentReceivedEventsTracker");
const BillEventsTracker_1 = require("./events/BillEventsTracker");
const AccountEventsTracker_1 = require("./events/AccountEventsTracker");
const ExpenseEventsTracker_1 = require("./events/ExpenseEventsTracker");
const AuthenticationEventsTracker_1 = require("./events/AuthenticationEventsTracker");
const ItemEventsTracker_1 = require("./events/ItemEventsTracker");
const BankTransactionEventsTracker_1 = require("./events/BankTransactionEventsTracker");
const CustomerEventsTracker_1 = require("./events/CustomerEventsTracker");
const VendorEventsTracker_1 = require("./events/VendorEventsTracker");
const ManualJournalEventsTracker_1 = require("./events/ManualJournalEventsTracker");
const BankRuleEventsTracker_1 = require("./events/BankRuleEventsTracker");
const PdfTemplateEventsTracker_1 = require("./events/PdfTemplateEventsTracker");
const PaymentMethodEventsTracker_1 = require("./events/PaymentMethodEventsTracker");
const PaymentLinkEventsTracker_1 = require("./events/PaymentLinkEventsTracker");
const StripeIntegrationEventsTracker_1 = require("./events/StripeIntegrationEventsTracker");
const postHog_module_1 = require("./postHog.module");
const ReportsEventsTracker_1 = require("./events/ReportsEventsTracker");
let EventTrackerModule = class EventTrackerModule {
};
exports.EventTrackerModule = EventTrackerModule;
exports.EventTrackerModule = EventTrackerModule = __decorate([
    (0, common_1.Module)({
        imports: [postHog_module_1.PostHogModule],
        providers: [
            SaleInvoicesEventsTracker_1.SaleInvoiceEventsTracker,
            SaleEstimateEventsTracker_1.SaleEstimateEventsTracker,
            PaymentMadeEventsTracker_1.PaymentMadeEventsTracker,
            PaymentReceivedEventsTracker_1.PaymentReceivedEventsTracker,
            BillEventsTracker_1.BillEventsTracker,
            AccountEventsTracker_1.AccountEventsTracker,
            ExpenseEventsTracker_1.ExpenseEventsTracker,
            AuthenticationEventsTracker_1.AuthenticationEventsTracker,
            ItemEventsTracker_1.ItemEventsTracker,
            BankTransactionEventsTracker_1.BankTransactionEventsTracker,
            CustomerEventsTracker_1.CustomerEventsTracker,
            VendorEventsTracker_1.VendorEventsTracker,
            ManualJournalEventsTracker_1.ManualJournalEventsTracker,
            BankRuleEventsTracker_1.BankRuleEventsTracker,
            PdfTemplateEventsTracker_1.PdfTemplateEventsTracker,
            PaymentMethodEventsTracker_1.PaymentMethodEventsTracker,
            PaymentLinkEventsTracker_1.PaymentLinkEventsTracker,
            StripeIntegrationEventsTracker_1.StripeIntegrationEventsTracker,
            ReportsEventsTracker_1.ReportsEventsTracker,
        ],
    })
], EventTrackerModule);
//# sourceMappingURL=EventTracker.module.js.map