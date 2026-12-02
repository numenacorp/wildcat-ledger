"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StripePaymentModule = void 0;
const common_1 = require("@nestjs/common");
const CreateStripeAccountLink_1 = require("./CreateStripeAccountLink");
const CreateStripeAccountService_1 = require("./CreateStripeAccountService");
const StripePaymentApplication_1 = require("./StripePaymentApplication");
const ExchangeStripeOauthToken_1 = require("./ExchangeStripeOauthToken");
const SeedStripeAccounts_1 = require("./subscribers/SeedStripeAccounts");
const StripeWebhooksSubscriber_1 = require("./subscribers/StripeWebhooksSubscriber");
const StripePayment_controller_1 = require("./StripePayment.controller");
const StripePaymentWebhooks_controller_1 = require("./StripePaymentWebhooks.controller");
const StripePaymentService_1 = require("./StripePaymentService");
const GetStripeAuthorizationLink_1 = require("./GetStripeAuthorizationLink");
const Accounts_module_1 = require("../Accounts/Accounts.module");
const CreatePaymentReceivedStripePayment_1 = require("./CreatePaymentReceivedStripePayment");
const SaleInvoices_module_1 = require("../SaleInvoices/SaleInvoices.module");
const PaymentsReceived_module_1 = require("../PaymentReceived/PaymentsReceived.module");
const Tenancy_module_1 = require("../Tenancy/Tenancy.module");
let StripePaymentModule = class StripePaymentModule {
};
exports.StripePaymentModule = StripePaymentModule;
exports.StripePaymentModule = StripePaymentModule = __decorate([
    (0, common_1.Module)({
        imports: [
            Tenancy_module_1.TenancyModule,
            Accounts_module_1.AccountsModule,
            PaymentsReceived_module_1.PaymentsReceivedModule,
            (0, common_1.forwardRef)(() => SaleInvoices_module_1.SaleInvoicesModule),
        ],
        providers: [
            StripePaymentService_1.StripePaymentService,
            GetStripeAuthorizationLink_1.GetStripeAuthorizationLinkService,
            CreateStripeAccountLink_1.CreateStripeAccountLinkService,
            CreateStripeAccountService_1.CreateStripeAccountService,
            StripePaymentApplication_1.StripePaymentApplication,
            ExchangeStripeOauthToken_1.ExchangeStripeOAuthTokenService,
            CreatePaymentReceivedStripePayment_1.CreatePaymentReceiveStripePayment,
            SeedStripeAccounts_1.SeedStripeAccountsOnOAuthGrantedSubscriber,
            StripeWebhooksSubscriber_1.StripeWebhooksSubscriber,
        ],
        exports: [StripePaymentService_1.StripePaymentService, GetStripeAuthorizationLink_1.GetStripeAuthorizationLinkService],
        controllers: [StripePayment_controller_1.StripeIntegrationController, StripePaymentWebhooks_controller_1.StripePaymentWebhooksController],
    })
], StripePaymentModule);
//# sourceMappingURL=StripePayment.module.js.map