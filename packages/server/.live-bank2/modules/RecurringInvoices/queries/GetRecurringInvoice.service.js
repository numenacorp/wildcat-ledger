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
exports.GetRecurringInvoice = void 0;
const common_1 = require("@nestjs/common");
const ServiceError_1 = require("../../Items/ServiceError");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const RecurringInvoice_1 = require("../models/RecurringInvoice");
const RecurringInvoice_types_1 = require("../RecurringInvoice.types");
const RecurringInvoice_transformer_1 = require("./RecurringInvoice.transformer");
let GetRecurringInvoice = class GetRecurringInvoice {
    constructor(transformer, recurringInvoiceModel) {
        this.transformer = transformer;
        this.recurringInvoiceModel = recurringInvoiceModel;
    }
    async getRecurringInvoice(recurringInvoiceId) {
        const recurringInvoice = await this.recurringInvoiceModel()
            .query()
            .findById(recurringInvoiceId)
            .withGraphFetched('entries.item')
            .withGraphFetched('customer')
            .withGraphFetched('branch')
            .withGraphFetched('warehouse')
            .withGraphFetched('pdfTemplate');
        if (!recurringInvoice) {
            throw new ServiceError_1.ServiceError(RecurringInvoice_types_1.ERRORS.RECURRING_INVOICE_NOT_FOUND);
        }
        return this.transformer.transform(recurringInvoice, new RecurringInvoice_transformer_1.RecurringInvoiceTransformer());
    }
};
exports.GetRecurringInvoice = GetRecurringInvoice;
exports.GetRecurringInvoice = GetRecurringInvoice = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(RecurringInvoice_1.RecurringInvoice.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable, Function])
], GetRecurringInvoice);
//# sourceMappingURL=GetRecurringInvoice.service.js.map