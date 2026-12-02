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
exports.BillTaxRateValidateSubscriber = void 0;
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const CommandTaxRatesValidator_service_1 = require("../commands/CommandTaxRatesValidator.service");
const common_1 = require("@nestjs/common");
let BillTaxRateValidateSubscriber = class BillTaxRateValidateSubscriber {
    constructor(taxRateDTOValidator) {
        this.taxRateDTOValidator = taxRateDTOValidator;
    }
    async validateBillEntriesTaxCodeExistanceOnCreating({ billDTO, }) {
        await this.taxRateDTOValidator.validateItemEntriesTaxCode(billDTO.entries);
    }
    async validateBillEntriesTaxIdExistanceOnCreating({ billDTO, }) {
        await this.taxRateDTOValidator.validateItemEntriesTaxCodeId(billDTO.entries);
    }
    async validateBillEntriesTaxCodeExistanceOnEditing({ billDTO, }) {
        await this.taxRateDTOValidator.validateItemEntriesTaxCode(billDTO.entries);
    }
    async validateBillEntriesTaxIdExistanceOnEditing({ billDTO, }) {
        await this.taxRateDTOValidator.validateItemEntriesTaxCodeId(billDTO.entries);
    }
};
exports.BillTaxRateValidateSubscriber = BillTaxRateValidateSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bill.onCreating),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BillTaxRateValidateSubscriber.prototype, "validateBillEntriesTaxCodeExistanceOnCreating", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bill.onCreating),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BillTaxRateValidateSubscriber.prototype, "validateBillEntriesTaxIdExistanceOnCreating", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bill.onEditing),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BillTaxRateValidateSubscriber.prototype, "validateBillEntriesTaxCodeExistanceOnEditing", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bill.onEditing),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BillTaxRateValidateSubscriber.prototype, "validateBillEntriesTaxIdExistanceOnEditing", null);
exports.BillTaxRateValidateSubscriber = BillTaxRateValidateSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CommandTaxRatesValidator_service_1.CommandTaxRatesValidators])
], BillTaxRateValidateSubscriber);
//# sourceMappingURL=BillTaxRateValidateSubscriber.js.map