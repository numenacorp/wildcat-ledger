"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentServicesApplication = void 0;
const GetPaymentServicesSpecificInvoice_1 = require("./queries/GetPaymentServicesSpecificInvoice");
const DeletePaymentMethodService_1 = require("./commands/DeletePaymentMethodService");
const EditPaymentMethodService_1 = require("./commands/EditPaymentMethodService");
const GetPaymentMethodsState_1 = require("./queries/GetPaymentMethodsState");
const GetPaymentService_1 = require("./queries/GetPaymentService");
const common_1 = require("@nestjs/common");
let PaymentServicesApplication = class PaymentServicesApplication {
    constructor(getPaymentServicesSpecificInvoice, deletePaymentMethodService, editPaymentMethodService, getPaymentMethodsStateService, getPaymentMethodService) {
        this.getPaymentServicesSpecificInvoice = getPaymentServicesSpecificInvoice;
        this.deletePaymentMethodService = deletePaymentMethodService;
        this.editPaymentMethodService = editPaymentMethodService;
        this.getPaymentMethodsStateService = getPaymentMethodsStateService;
        this.getPaymentMethodService = getPaymentMethodService;
    }
    async getPaymentServicesForInvoice() {
        return this.getPaymentServicesSpecificInvoice.getPaymentServicesInvoice();
    }
    async getPaymentService(paymentServiceId) {
        return this.getPaymentMethodService.getPaymentMethod(paymentServiceId);
    }
    async deletePaymentMethod(paymentIntegrationId) {
        return this.deletePaymentMethodService.deletePaymentMethod(paymentIntegrationId);
    }
    async editPaymentMethod(paymentIntegrationId, editPaymentMethodDTO) {
        return this.editPaymentMethodService.editPaymentMethod(paymentIntegrationId, editPaymentMethodDTO);
    }
    async getPaymentMethodsState() {
        return this.getPaymentMethodsStateService.getPaymentMethodsState();
    }
};
exports.PaymentServicesApplication = PaymentServicesApplication;
exports.PaymentServicesApplication = PaymentServicesApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [GetPaymentServicesSpecificInvoice_1.GetPaymentServicesSpecificInvoice,
        DeletePaymentMethodService_1.DeletePaymentMethodService,
        EditPaymentMethodService_1.EditPaymentMethodService,
        GetPaymentMethodsState_1.GetPaymentMethodsStateService,
        GetPaymentService_1.GetPaymentMethodService])
], PaymentServicesApplication);
//# sourceMappingURL=PaymentServicesApplication.js.map