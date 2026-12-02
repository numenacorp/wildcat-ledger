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
exports.GetRecurringInvoiceInvoices = void 0;
const common_1 = require("@nestjs/common");
const SaleInvoice_1 = require("../../SaleInvoices/models/SaleInvoice");
const SaleInvoice_transformer_1 = require("../../SaleInvoices/queries/SaleInvoice.transformer");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
let GetRecurringInvoiceInvoices = class GetRecurringInvoiceInvoices {
    constructor(transformer, saleInvoiceModel) {
        this.transformer = transformer;
        this.saleInvoiceModel = saleInvoiceModel;
    }
    async getRecurringInvoiceInvoices(recurringInvoiceId, query) {
        const page = query.page || 1;
        const pageSize = query.pageSize || 12;
        const { results, pagination } = await this.saleInvoiceModel()
            .query()
            .where('recurring_invoice_id', recurringInvoiceId)
            .withGraphFetched('entries.item')
            .withGraphFetched('customer')
            .orderBy('invoice_date', 'DESC')
            .pagination(page - 1, pageSize);
        const data = await this.transformer.transform(results, new SaleInvoice_transformer_1.SaleInvoiceTransformer());
        return { data, pagination };
    }
};
exports.GetRecurringInvoiceInvoices = GetRecurringInvoiceInvoices;
exports.GetRecurringInvoiceInvoices = GetRecurringInvoiceInvoices = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(SaleInvoice_1.SaleInvoice.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable, Function])
], GetRecurringInvoiceInvoices);
//# sourceMappingURL=GetRecurringInvoiceInvoices.service.js.map