"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.planFamilyAllowsFeature = exports.isGoPlanFamily = exports.ALL_SUBSCRIPTION_FEATURES = exports.SubscriptionFeature = void 0;
var SubscriptionFeature;
(function (SubscriptionFeature) {
    SubscriptionFeature["SaleInvoices"] = "sale_invoices";
    SubscriptionFeature["Bills"] = "bills";
    SubscriptionFeature["SaleEstimates"] = "sale_estimates";
    SubscriptionFeature["BankFeeds"] = "bank_feeds";
    SubscriptionFeature["Accounts"] = "accounts";
    SubscriptionFeature["ManualJournals"] = "manual_journals";
    SubscriptionFeature["FinancialReports"] = "financial_reports";
    SubscriptionFeature["UserSeats"] = "user_seats";
    SubscriptionFeature["MultiCurrency"] = "multi_currency";
    SubscriptionFeature["TransactionsLocking"] = "transactions_locking";
    SubscriptionFeature["Inventory"] = "inventory";
    SubscriptionFeature["UserRoles"] = "user_roles";
    SubscriptionFeature["VendorCredits"] = "vendor_credits";
    SubscriptionFeature["Budgeting"] = "budgeting";
    SubscriptionFeature["CostCenters"] = "cost_centers";
    SubscriptionFeature["Branches"] = "branches";
    SubscriptionFeature["Warehouses"] = "warehouses";
    SubscriptionFeature["SalesTax"] = "sales_tax";
    SubscriptionFeature["SmsNotifications"] = "sms_notifications";
    SubscriptionFeature["LandedCost"] = "landed_cost";
    SubscriptionFeature["TrackingCategories"] = "tracking_categories";
})(SubscriptionFeature || (exports.SubscriptionFeature = SubscriptionFeature = {}));
exports.ALL_SUBSCRIPTION_FEATURES = Object.values(SubscriptionFeature);
const BASIC_PLAN_FEATURES = [
    SubscriptionFeature.SaleInvoices,
    SubscriptionFeature.SaleEstimates,
    SubscriptionFeature.SalesTax,
    SubscriptionFeature.BankFeeds,
    SubscriptionFeature.Accounts,
    SubscriptionFeature.ManualJournals,
    SubscriptionFeature.FinancialReports,
    SubscriptionFeature.UserSeats,
];
const ESSENTIAL_PLAN_FEATURES = [
    ...BASIC_PLAN_FEATURES,
    SubscriptionFeature.Bills,
    SubscriptionFeature.MultiCurrency,
    SubscriptionFeature.TransactionsLocking,
    SubscriptionFeature.Inventory,
];
const PLUS_PLAN_FEATURES = [
    ...ESSENTIAL_PLAN_FEATURES,
    SubscriptionFeature.UserRoles,
    SubscriptionFeature.VendorCredits,
    SubscriptionFeature.Budgeting,
    SubscriptionFeature.CostCenters,
];
const BIG_PLAN_FEATURES = [
    ...PLUS_PLAN_FEATURES,
    SubscriptionFeature.Branches,
    SubscriptionFeature.Warehouses,
];
const PLAN_FAMILY_FEATURES = {
    'capital-basic': BASIC_PLAN_FEATURES,
    'capital-essential': ESSENTIAL_PLAN_FEATURES,
    'capital-plus': PLUS_PLAN_FEATURES,
    'capital-big': BIG_PLAN_FEATURES,
};
const isGoPlanFamily = (familySlug) => familySlug === 'go';
exports.isGoPlanFamily = isGoPlanFamily;
const planFamilyAllowsFeature = (familySlug, feature) => {
    if (!familySlug || (0, exports.isGoPlanFamily)(familySlug)) {
        return !familySlug;
    }
    const features = PLAN_FAMILY_FEATURES[familySlug];
    if (!features) {
        return true;
    }
    return features.includes(feature);
};
exports.planFamilyAllowsFeature = planFamilyAllowsFeature;
//# sourceMappingURL=SubscriptionFeatures.js.map