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
exports.TaxRatesApplication = void 0;
const CreateTaxRate_service_1 = require("./commands/CreateTaxRate.service");
const DeleteTaxRate_service_1 = require("./commands/DeleteTaxRate.service");
const EditTaxRate_service_1 = require("./commands/EditTaxRate.service");
const GetTaxRate_service_1 = require("./queries/GetTaxRate.service");
const ActivateTaxRate_service_1 = require("./commands/ActivateTaxRate.service");
const InactivateTaxRate_1 = require("./commands/InactivateTaxRate");
const common_1 = require("@nestjs/common");
const GetTaxRates_service_1 = require("./queries/GetTaxRates.service");
let TaxRatesApplication = class TaxRatesApplication {
    constructor(createTaxRateService, editTaxRateService, deleteTaxRateService, getTaxRateService, activateTaxRateService, inactivateTaxRateService, getTaxRatesService) {
        this.createTaxRateService = createTaxRateService;
        this.editTaxRateService = editTaxRateService;
        this.deleteTaxRateService = deleteTaxRateService;
        this.getTaxRateService = getTaxRateService;
        this.activateTaxRateService = activateTaxRateService;
        this.inactivateTaxRateService = inactivateTaxRateService;
        this.getTaxRatesService = getTaxRatesService;
    }
    createTaxRate(createTaxRateDTO) {
        return this.createTaxRateService.createTaxRate(createTaxRateDTO);
    }
    editTaxRate(taxRateId, editTaxRateDTO) {
        return this.editTaxRateService.editTaxRate(taxRateId, editTaxRateDTO);
    }
    deleteTaxRate(taxRateId) {
        return this.deleteTaxRateService.deleteTaxRate(taxRateId);
    }
    getTaxRate(taxRateId) {
        return this.getTaxRateService.getTaxRate(taxRateId);
    }
    getTaxRates() {
        return this.getTaxRatesService.getTaxRates();
    }
    activateTaxRate(taxRateId) {
        return this.activateTaxRateService.activateTaxRate(taxRateId);
    }
    inactivateTaxRate(taxRateId) {
        return this.inactivateTaxRateService.inactivateTaxRate(taxRateId);
    }
};
exports.TaxRatesApplication = TaxRatesApplication;
exports.TaxRatesApplication = TaxRatesApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreateTaxRate_service_1.CreateTaxRate,
        EditTaxRate_service_1.EditTaxRateService,
        DeleteTaxRate_service_1.DeleteTaxRateService,
        GetTaxRate_service_1.GetTaxRateService,
        ActivateTaxRate_service_1.ActivateTaxRateService,
        InactivateTaxRate_1.InactivateTaxRateService,
        GetTaxRates_service_1.GetTaxRatesService])
], TaxRatesApplication);
//# sourceMappingURL=TaxRate.application.js.map