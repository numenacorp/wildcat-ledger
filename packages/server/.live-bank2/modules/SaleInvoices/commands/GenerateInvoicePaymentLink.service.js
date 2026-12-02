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
exports.GenerateShareLink = void 0;
const moment = require("moment");
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const uuid_1 = require("uuid");
const GeneratePaymentLink_transformer_1 = require("./GeneratePaymentLink.transformer");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const events_1 = require("../../../common/events/events");
const PaymentLink_1 = require("../../PaymentLinks/models/PaymentLink");
const SaleInvoice_1 = require("../models/SaleInvoice");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
const config_1 = require("@nestjs/config");
let GenerateShareLink = class GenerateShareLink {
    constructor(uow, eventPublisher, transformer, tenancyContext, configService, saleInvoiceModel, paymentLinkModel) {
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.transformer = transformer;
        this.tenancyContext = tenancyContext;
        this.configService = configService;
        this.saleInvoiceModel = saleInvoiceModel;
        this.paymentLinkModel = paymentLinkModel;
    }
    async generatePaymentLink(saleInvoiceId, publicity = 'private', expiryTime = '') {
        const foundInvoice = await this.saleInvoiceModel()
            .query()
            .findById(saleInvoiceId)
            .throwIfNotFound();
        const tenant = await this.tenancyContext.getTenant();
        const linkId = (0, uuid_1.v4)();
        const expiryAt = expiryTime
            ? moment(expiryTime).endOf('day').toDate()
            : null;
        const commonEventPayload = {
            saleInvoiceId,
            publicity,
            expiryTime,
        };
        return this.uow.withTransaction(async (trx) => {
            await this.eventPublisher.emitAsync(events_1.events.saleInvoice.onPublicLinkGenerating, { ...commonEventPayload, trx });
            const paymentLink = await this.paymentLinkModel.query().insert({
                linkId,
                publicity,
                expiryAt,
                resourceId: foundInvoice.id,
                resourceType: 'SaleInvoice',
                tenantId: tenant.id,
            });
            await this.eventPublisher.emitAsync(events_1.events.saleInvoice.onPublicLinkGenerated, {
                ...commonEventPayload,
                paymentLink,
                trx,
            });
            return this.transformer.transform(paymentLink, new GeneratePaymentLink_transformer_1.GeneratePaymentLinkTransformer(), {
                baseUrl: this.configService.get('app.baseUrl'),
            });
        });
    }
};
exports.GenerateShareLink = GenerateShareLink;
exports.GenerateShareLink = GenerateShareLink = __decorate([
    (0, common_1.Injectable)(),
    __param(5, (0, common_1.Inject)(SaleInvoice_1.SaleInvoice.name)),
    __param(6, (0, common_1.Inject)(PaymentLink_1.PaymentLink.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2,
        TransformerInjectable_service_1.TransformerInjectable,
        TenancyContext_service_1.TenancyContext,
        config_1.ConfigService, Function, Object])
], GenerateShareLink);
//# sourceMappingURL=GenerateInvoicePaymentLink.service.js.map