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
exports.SaleInvoiceTaxRateValidateSubscriber = void 0;
const CommandTaxRatesValidator_service_1 = require("../commands/CommandTaxRatesValidator.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const events_1 = require("../../../common/events/events");
let SaleInvoiceTaxRateValidateSubscriber = class SaleInvoiceTaxRateValidateSubscriber {
    constructor(taxRateDTOValidator) {
        this.taxRateDTOValidator = taxRateDTOValidator;
    }
    async validateSaleInvoiceEntriesTaxCodeExistanceOnCreating({ saleInvoiceDTO, }) {
        await this.taxRateDTOValidator.validateItemEntriesTaxCode(saleInvoiceDTO.entries);
    }
    async validateSaleInvoiceEntriesTaxIdExistanceOnCreating({ saleInvoiceDTO, }) {
        await this.taxRateDTOValidator.validateItemEntriesTaxCodeId(saleInvoiceDTO.entries);
    }
    async validateSaleInvoiceEntriesTaxCodeExistanceOnEditing({ saleInvoiceDTO, }) {
        await this.taxRateDTOValidator.validateItemEntriesTaxCode(saleInvoiceDTO.entries);
    }
    async validateSaleInvoiceEntriesTaxIdExistanceOnEditing({ saleInvoiceDTO, }) {
        await this.taxRateDTOValidator.validateItemEntriesTaxCodeId(saleInvoiceDTO.entries);
    }
};
exports.SaleInvoiceTaxRateValidateSubscriber = SaleInvoiceTaxRateValidateSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onCreating),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SaleInvoiceTaxRateValidateSubscriber.prototype, "validateSaleInvoiceEntriesTaxCodeExistanceOnCreating", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onCreating),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SaleInvoiceTaxRateValidateSubscriber.prototype, "validateSaleInvoiceEntriesTaxIdExistanceOnCreating", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onEditing),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SaleInvoiceTaxRateValidateSubscriber.prototype, "validateSaleInvoiceEntriesTaxCodeExistanceOnEditing", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onEditing),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SaleInvoiceTaxRateValidateSubscriber.prototype, "validateSaleInvoiceEntriesTaxIdExistanceOnEditing", null);
exports.SaleInvoiceTaxRateValidateSubscriber = SaleInvoiceTaxRateValidateSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CommandTaxRatesValidator_service_1.CommandTaxRatesValidators])
], SaleInvoiceTaxRateValidateSubscriber);
//# sourceMappingURL=SaleInvoiceTaxRateValidateSubscriber.js.map