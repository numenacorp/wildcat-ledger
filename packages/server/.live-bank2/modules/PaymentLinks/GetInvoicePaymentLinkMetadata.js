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
exports.GetInvoicePaymentLinkMetadata = void 0;
const nestjs_cls_1 = require("nestjs-cls");
const common_1 = require("@nestjs/common");
const SaleInvoice_1 = require("../SaleInvoices/models/SaleInvoice");
const TransformerInjectable_service_1 = require("../Transformer/TransformerInjectable.service");
const PaymentLink_1 = require("./models/PaymentLink");
const payment_link_utils_1 = require("./payment-link.utils");
const GetInvoicePaymentLink_transformer_1 = require("../SaleInvoices/queries/GetInvoicePaymentLink.transformer");
const TenantModel_1 = require("../System/models/TenantModel");
let GetInvoicePaymentLinkMetadata = class GetInvoicePaymentLinkMetadata {
    constructor(transformer, clsService, saleInvoiceModel, paymentLinkModel, systemTenantModel) {
        this.transformer = transformer;
        this.clsService = clsService;
        this.saleInvoiceModel = saleInvoiceModel;
        this.paymentLinkModel = paymentLinkModel;
        this.systemTenantModel = systemTenantModel;
    }
    async getInvoicePaymentLinkMeta(linkId) {
        const paymentLink = await this.paymentLinkModel
            .query()
            .findOne('linkId', linkId)
            .where('resourceType', 'SaleInvoice')
            .throwIfNotFound();
        const callerOrganizationId = this.clsService.get('organizationId');
        const tenant = await this.systemTenantModel
            .query()
            .findById(paymentLink.tenantId);
        (0, payment_link_utils_1.assertPaymentLinkAccessible)(paymentLink, tenant.organizationId, callerOrganizationId);
        this.clsService.set('organizationId', tenant.organizationId);
        const invoice = await this.saleInvoiceModel()
            .query()
            .findById(paymentLink.resourceId)
            .withGraphFetched('entries.item')
            .withGraphFetched('customer')
            .withGraphFetched('taxes.taxRate')
            .withGraphFetched('paymentMethods.paymentIntegration')
            .withGraphFetched('pdfTemplate')
            .throwIfNotFound();
        return this.transformer.transform(invoice, new GetInvoicePaymentLink_transformer_1.GetInvoicePaymentLinkMetaTransformer());
    }
};
exports.GetInvoicePaymentLinkMetadata = GetInvoicePaymentLinkMetadata;
exports.GetInvoicePaymentLinkMetadata = GetInvoicePaymentLinkMetadata = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(SaleInvoice_1.SaleInvoice.name)),
    __param(3, (0, common_1.Inject)(PaymentLink_1.PaymentLink.name)),
    __param(4, (0, common_1.Inject)(TenantModel_1.TenantModel.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable,
        nestjs_cls_1.ClsService, Function, Object, Object])
], GetInvoicePaymentLinkMetadata);
//# sourceMappingURL=GetInvoicePaymentLinkMetadata.js.map