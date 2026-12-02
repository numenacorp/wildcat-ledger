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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetPaymentLinkInvoicePdf = void 0;
const common_1 = require("@nestjs/common");
const SaleInvoicePdf_service_1 = require("../SaleInvoices/queries/SaleInvoicePdf.service");
const PaymentLink_1 = require("./models/PaymentLink");
const nestjs_cls_1 = require("nestjs-cls");
const TenantModel_1 = require("../System/models/TenantModel");
const payment_link_utils_1 = require("./payment-link.utils");
let GetPaymentLinkInvoicePdf = class GetPaymentLinkInvoicePdf {
    constructor(getSaleInvoicePdfService, clsService, paymentLinkModel, systemTenantModel) {
        this.getSaleInvoicePdfService = getSaleInvoicePdfService;
        this.clsService = clsService;
        this.paymentLinkModel = paymentLinkModel;
        this.systemTenantModel = systemTenantModel;
    }
    async getPaymentLinkInvoicePdf(paymentLinkId) {
        const paymentLink = await this.paymentLinkModel
            .query()
            .findOne('linkId', paymentLinkId)
            .where('resourceType', 'SaleInvoice')
            .throwIfNotFound();
        const saleInvoiceId = paymentLink.resourceId;
        const callerOrganizationId = this.clsService.get('organizationId');
        const tenant = await this.systemTenantModel
            .query()
            .findById(paymentLink.tenantId);
        (0, payment_link_utils_1.assertPaymentLinkAccessible)(paymentLink, tenant.organizationId, callerOrganizationId);
        this.clsService.set('organizationId', tenant.organizationId);
        return this.getSaleInvoicePdfService.getSaleInvoicePdf(saleInvoiceId);
    }
};
exports.GetPaymentLinkInvoicePdf = GetPaymentLinkInvoicePdf;
exports.GetPaymentLinkInvoicePdf = GetPaymentLinkInvoicePdf = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(PaymentLink_1.PaymentLink.name)),
    __param(3, (0, common_1.Inject)(TenantModel_1.TenantModel.name)),
    __metadata("design:paramtypes", [SaleInvoicePdf_service_1.SaleInvoicePdf,
        nestjs_cls_1.ClsService, Object, Object])
], GetPaymentLinkInvoicePdf);
//# sourceMappingURL=GetPaymentLinkInvoicePdf.js.map