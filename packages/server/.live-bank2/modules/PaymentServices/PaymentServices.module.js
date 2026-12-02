"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentServicesModule = void 0;
const common_1 = require("@nestjs/common");
const DeletePaymentMethodService_1 = require("./commands/DeletePaymentMethodService");
const EditPaymentMethodService_1 = require("./commands/EditPaymentMethodService");
const GetPaymentService_1 = require("./queries/GetPaymentService");
const GetPaymentServicesSpecificInvoice_1 = require("./queries/GetPaymentServicesSpecificInvoice");
const GetPaymentMethodsState_1 = require("./queries/GetPaymentMethodsState");
const PaymentServicesApplication_1 = require("./PaymentServicesApplication");
const PaymentServices_controller_1 = require("./PaymentServices.controller");
const Tenancy_module_1 = require("../Tenancy/TenancyModels/Tenancy.module");
const PaymentIntegration_model_1 = require("./models/PaymentIntegration.model");
const TransactionPaymentServiceEntry_model_1 = require("./models/TransactionPaymentServiceEntry.model");
const StripePayment_module_1 = require("../StripePayment/StripePayment.module");
const models = [
    (0, Tenancy_module_1.RegisterTenancyModel)(PaymentIntegration_model_1.PaymentIntegration),
    (0, Tenancy_module_1.RegisterTenancyModel)(TransactionPaymentServiceEntry_model_1.TransactionPaymentServiceEntry),
];
let PaymentServicesModule = class PaymentServicesModule {
};
exports.PaymentServicesModule = PaymentServicesModule;
exports.PaymentServicesModule = PaymentServicesModule = __decorate([
    (0, common_1.Module)({
        imports: [...models, StripePayment_module_1.StripePaymentModule],
        exports: [...models],
        providers: [
            DeletePaymentMethodService_1.DeletePaymentMethodService,
            EditPaymentMethodService_1.EditPaymentMethodService,
            GetPaymentService_1.GetPaymentMethodService,
            GetPaymentMethodsState_1.GetPaymentMethodsStateService,
            GetPaymentServicesSpecificInvoice_1.GetPaymentServicesSpecificInvoice,
            PaymentServicesApplication_1.PaymentServicesApplication,
        ],
        controllers: [PaymentServices_controller_1.PaymentServicesController],
    })
], PaymentServicesModule);
//# sourceMappingURL=PaymentServices.module.js.map