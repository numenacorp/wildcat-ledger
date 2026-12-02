"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentLinksModule = void 0;
const common_1 = require("@nestjs/common");
const CreateInvoiceCheckoutSession_1 = require("./CreateInvoiceCheckoutSession");
const GetPaymentLinkInvoicePdf_1 = require("./GetPaymentLinkInvoicePdf");
const PaymentLinksApplication_1 = require("./PaymentLinksApplication");
const PaymentLinks_controller_1 = require("./PaymentLinks.controller");
const SystemModels_module_1 = require("../System/SystemModels/SystemModels.module");
const PaymentLink_1 = require("./models/PaymentLink");
const StripePayment_module_1 = require("../StripePayment/StripePayment.module");
const SaleInvoices_module_1 = require("../SaleInvoices/SaleInvoices.module");
const GetInvoicePaymentLinkMetadata_1 = require("./GetInvoicePaymentLinkMetadata");
const Tenancy_module_1 = require("../Tenancy/Tenancy.module");
const models = [(0, SystemModels_module_1.InjectSystemModel)(PaymentLink_1.PaymentLink)];
let PaymentLinksModule = class PaymentLinksModule {
};
exports.PaymentLinksModule = PaymentLinksModule;
exports.PaymentLinksModule = PaymentLinksModule = __decorate([
    (0, common_1.Module)({
        imports: [
            Tenancy_module_1.TenancyModule,
            (0, common_1.forwardRef)(() => StripePayment_module_1.StripePaymentModule),
            (0, common_1.forwardRef)(() => SaleInvoices_module_1.SaleInvoicesModule),
        ],
        providers: [
            ...models,
            CreateInvoiceCheckoutSession_1.CreateInvoiceCheckoutSession,
            GetPaymentLinkInvoicePdf_1.GetPaymentLinkInvoicePdf,
            PaymentLinksApplication_1.PaymentLinksApplication,
            GetInvoicePaymentLinkMetadata_1.GetInvoicePaymentLinkMetadata,
        ],
        controllers: [PaymentLinks_controller_1.PaymentLinksController],
        exports: [...models, PaymentLinksApplication_1.PaymentLinksApplication],
    })
], PaymentLinksModule);
//# sourceMappingURL=PaymentLinks.module.js.map